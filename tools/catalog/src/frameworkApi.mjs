import path from 'node:path';
import ts from 'typescript';

function option(node, key) {
  return node?.properties?.find((p) => p.name?.text === key)?.initializer;
}

function literal(node) {
  if (node && ts.isAsExpression(node)) return literal(node.expression);
  if (!node || node.getText() === 'undefined') return undefined;
  if (ts.isObjectLiteralExpression(node) && !node.properties.length) return {};
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  throw Error('Unsupported static value: ' + node.getText());
}

function eventType(checker, type, annotation) {
  if (annotation?.kind === ts.SyntaxKind.UnknownKeyword && type?.flags & ts.TypeFlags.Unknown)
    return 'unknown';
  return typeText(checker, type);
}

function typeText(checker, type) {
  if (!type || type.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.Never))
    throw Error('Unresolved public type');
  if (type.isUnion()) {
    const parts = type.types.filter((t) => !(t.flags & ts.TypeFlags.Undefined));
    if (parts.every((t) => t.flags & ts.TypeFlags.BooleanLiteral)) return 'boolean';
    return parts.map((t) => typeText(checker, t)).join(' | ');
  }
  if (type.symbol?.name === 'PaginationChange' || type.aliasSymbol?.name === 'PaginationChange') {
    return (
      '{ ' +
      type
        .getProperties()
        .map((p) => p.name + ': ' + typeText(checker, checker.getTypeOfSymbol(p)))
        .join('; ') +
      ' }'
    );
  }
  return checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation);
}

function vueApi(checker, declaration) {
  const options = declaration.initializer.arguments[0];
  const api = { properties: [], defaults: {}, slots: [], returnType: 'DefineComponent' };
  const fields = (key) => {
    const source = option(options, key);
    return source ? checker.getTypeAtLocation(source).getProperties() : [];
  };
  for (const prop of fields('props')) {
    const init = (prop.valueDeclaration ?? prop.declarations[0]).initializer;
    const ctor = option(init, 'type') ?? init;
    const primitives = { Boolean: 'boolean', String: 'string', Number: 'number' };
    const constructors = ts.isArrayLiteralExpression(ctor) ? ctor.elements : [ctor];
    const types = constructors.map((c) =>
      Object.hasOwn(primitives, c.getText()) ? primitives[c.getText()] : undefined,
    );
    const primitive = types.length && types.every(Boolean) ? types.join(' | ') : undefined;
    const argument = ctor.type?.typeArguments?.[0];
    if (!primitive && !argument) throw Error('Unsupported Vue prop ' + prop.name);
    const type = primitive ?? typeText(checker, checker.getTypeFromTypeNode(argument));
    const fallback = option(init, 'default');
    const value = fallback ? literal(fallback) : types.includes('boolean') ? false : undefined;
    if (value !== undefined) api.defaults[prop.name] = value;
    api.properties.push({
      name: prop.name,
      type,
      optional: !literal(option(init, 'required')),
      kind: 'input',
    });
  }
  for (const event of fields('emits')) {
    const [signature] = checker.getTypeOfSymbol(event).getCallSignatures();
    if (!signature || signature.parameters.length > 1)
      throw Error('Unsupported Vue emit ' + event.name);
    const type = signature.parameters.length
      ? eventType(
          checker,
          checker.getTypeOfSymbol(signature.parameters[0]),
          signature.parameters[0].valueDeclaration?.type,
        )
      : 'void';
    api.properties.push({ name: event.name, type, optional: true, kind: 'event' });
  }
  const slots = option(options, 'slots')?.type.typeArguments[0];
  if (slots)
    api.slots = checker
      .getTypeFromTypeNode(slots)
      .getProperties()
      .map((p) => p.name);
  return api;
}

function angularApi(checker, declaration) {
  const decorator = ts
    .getDecorators(declaration)
    ?.map((d) => d.expression)
    .find((call) => ['Component', 'Directive'].includes(call.expression.getText()));
  if (!decorator) throw Error('Missing Angular decorator ' + declaration.name.text);
  const meta = decorator.arguments[0];
  const api = {
    properties: [],
    defaults: {},
    slots: [],
    selector: literal(option(meta, 'selector')),
    returnType: decorator.expression.getText(),
  };
  const template = option(meta, 'template');
  if (template && ts.isStringLiteralLike(template)) {
    for (const match of template.text.matchAll(/<ng-content\b([^>]*)>/g)) {
      const slot = match[1].match(/select=["']([^"']+)["']/)?.[1] ?? 'default';
      if (!api.slots.includes(slot)) api.slots.push(slot);
    }
  }
  for (const member of checker.getTypeAtLocation(declaration).getProperties()) {
    const call = member.valueDeclaration?.initializer;
    if (!call || !ts.isCallExpression(call)) continue;
    const factory = call.expression.getText();
    if (!['input', 'input.required', 'output'].includes(factory)) continue;
    const required = factory === 'input.required';
    const options = call.arguments[factory === 'input' ? 1 : 0];
    const name = literal(option(options, 'alias')) ?? member.name;
    const signal = checker.getTypeAtLocation(call);
    const payload = checker.getTypeArguments(signal)[0];
    const type =
      factory === 'output'
        ? eventType(checker, payload, call.typeArguments?.[0])
        : typeText(checker, payload);
    api.properties.push({
      name,
      type,
      optional: !required,
      kind: factory === 'output' ? 'event' : 'input',
    });
    const value = factory === 'input' ? literal(call.arguments[0]) : undefined;
    if (value !== undefined) api.defaults[name] = value;
  }
  for (const host of option(meta, 'hostDirectives')?.elements ?? []) {
    const target = checker.getTypeAtLocation(option(host, 'directive')).symbol.valueDeclaration;
    const source = angularApi(checker, target);
    for (const key of ['inputs', 'outputs']) {
      for (const item of option(host, key)?.elements ?? []) {
        const [original, alias = original] = literal(item).split(/\s*:\s*/);
        const prop = source.properties.find(
          (p) => p.name === original && p.kind === (key === 'inputs' ? 'input' : 'event'),
        );
        if (!prop) throw Error('Unknown host binding ' + original);
        api.properties.push({ ...prop, name: alias });
        if (Object.hasOwn(source.defaults, original))
          api.defaults[alias] = source.defaults[original];
      }
    }
  }
  return api;
}

export function createFrameworkReader(root) {
  const paths = {};
  const register = (name, file) =>
    (paths['@dreadnought/' + name] = [path.join(root, 'packages', file)]);
  register('ui', 'ui/src/index.ts');
  register('core', 'core/src/index.ts');
  for (const framework of ['vue', 'angular']) {
    register('ui/' + framework, 'ui/src/adapters/' + framework + '/index.ts');
    for (const entry of ['logic', 'unstyled'])
      register(framework + '/' + entry, 'adapters/' + framework + '/src/' + entry + '.ts');
  }
  const program = ts.createProgram(Object.values(paths).flat(), {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    experimentalDecorators: true,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    types: [],
    paths,
  });
  const checker = program.getTypeChecker();
  return (importPath, exportName) => {
    const file = program.getSourceFile(paths[importPath][0]);
    const symbol = checker
      .getExportsOfModule(checker.getSymbolAtLocation(file))
      .find((s) => s.name === exportName);
    if (!symbol) throw Error('Missing public export ' + importPath + '/' + exportName);
    const declaration = (
      symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
    ).valueDeclaration;
    const api = ts.isClassDeclaration(declaration)
      ? angularApi(checker, declaration)
      : vueApi(checker, declaration);
    for (const prop of api.properties) prop.origin = 'library';
    return api;
  };
}
