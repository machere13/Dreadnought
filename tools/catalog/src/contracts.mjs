import ts from 'typescript';
import { getExport } from './compiler.mjs';

function printType(checker, type, flags = 0) {
  const result = checker.typeToString(type, undefined,
    ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope | flags);
  if (/import\(["'](?:[A-Za-z]:|\/|\.\.)/.test(result)) throw new Error('Internal path leaked into a public type');
  return result;
}

function literalValues(type) {
  const members = (type.isUnion() ? type.types : [type]).filter((item) => !(item.flags & ts.TypeFlags.Undefined));
  if (!members.length || !members.every((item) => item.isStringLiteral() || item.isNumberLiteral())) return undefined;
  return members.map((item) => item.value);
}

function describeReferencedTypes(checker, input, declaration, outputs) {
  const seen = new Set();
  const definitions = new Map();
  function visit(type) {
    if (seen.has(type)) return;
    seen.add(type);
    for (const argument of type.aliasTypeArguments ?? type.typeArguments ?? []) visit(argument);
    const symbol = type.aliasSymbol ?? type.getSymbol();
    const local = symbol?.declarations?.some(node => {
      const file = node.getSourceFile().fileName.replaceAll('\\', '/');
      return file.includes('/packages/') && !file.includes('/node_modules/');
    });
    if (symbol && !local) return;
    if (type.isUnionOrIntersection()) for (const member of type.types) visit(member);
    const signatures = type.getCallSignatures();
    for (const signature of signatures) {
      for (const parameter of signature.parameters) visit(checker.getTypeOfSymbolAtLocation(parameter, declaration));
      visit(checker.getReturnTypeOfSignature(signature));
    }
    if (!local) return;
    const properties = [...checker.getPropertiesOfType(type)]
      .filter(property => !property.declarations?.some(node =>
        node.getSourceFile().fileName.replaceAll('\\', '/').includes('/node_modules/')))
      .sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    for (const property of properties) visit(checker.getTypeOfSymbolAtLocation(property, declaration));
    const bases = type.getBaseTypes?.() ?? [];
    for (const base of bases) visit(base);
    if (symbol.name.startsWith('__')) return;
    const name = printType(checker, type);
    let definition = printType(checker, type, ts.TypeFormatFlags.InTypeAlias);
    if (definition === name && (properties.length || bases.length)) {
      const members = `{ ${properties.map(property => `${JSON.stringify(property.name)}${property.flags & ts.SymbolFlags.Optional ? '?' : ''}: ${printType(checker, checker.getTypeOfSymbolAtLocation(property, declaration))}`).join('; ')} }`;
      definition = [...bases.map(base => printType(checker, base)), members].join(' & ');
    }
    if (definition !== name) definitions.set(name, definition);
  }
  if (input) for (const branch of input.isUnion() ? input.types : [input]) {
    for (const property of checker.getPropertiesOfType(branch)) {
      if (property.declarations?.some(node => node.getSourceFile().fileName.replaceAll('\\', '/').includes('/node_modules/'))) continue;
      visit(checker.getTypeOfSymbolAtLocation(property, declaration));
    }
  }
  for (const type of outputs) visit(type);
  return Object.fromEntries([...definitions].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
}

function describeVariants(checker, input, declaration) {
  if (!input) return [{properties: []}];
  const type = checker.getNonNullableType(input);
  return (type.isUnion() ? type.types : [type]).map(branch => ({
    properties: [...((branch.flags & ts.TypeFlags.Object || branch.isIntersection()) && !checker.isArrayType(branch) && !checker.isTupleType(branch)
      ? checker.getPropertiesOfType(branch) : [])]
      .sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)
      .map(property => {
        const value = checker.getTypeOfSymbolAtLocation(property, declaration);
        return {
          name: property.name, type: printType(checker, value), optional: Boolean(property.flags & ts.SymbolFlags.Optional),
          values: literalValues(value),
          origin: property.declarations?.some(node => node.getSourceFile().fileName.replaceAll('\\', '/').includes('/node_modules/'))
            ? 'dependency' : 'library',
        };
      }),
  }));
}

export function getSignatures(context, binding) {
  const { checker } = context;
  const symbol = getExport(context, binding.importPath, binding.exportName);
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
  let type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
  for (const member of binding.propertyPath ?? []) {
    const property = checker.getPropertyOfType(type, member);
    if (!property) throw new Error(`Missing public member: ${binding.exportName}.${member}`);
    type = checker.getTypeOfSymbolAtLocation(property, property.valueDeclaration ?? declaration);
  }
  const signatures = type.getCallSignatures();
  if (!signatures.length) throw new Error(`Not a callable export: ${binding.exportName}`);
  return { signatures, declaration };
}

export function describeContract(context, binding) {
  const { checker } = context;
  const { signatures, declaration } = getSignatures(context, binding);
  return signatures.map((signature) => {
    const parameter = signature.parameters[0];
    const input = parameter && checker.getTypeOfSymbolAtLocation(parameter, declaration);
    return {
      parameters: signature.parameters.map((parameter, index) => {
        const type = checker.getTypeOfSymbolAtLocation(parameter, declaration);
        const variants = index > 0 ? describeVariants(checker, type, declaration) : undefined;
        const values = literalValues(type);
        return {
          name: parameter.name, type: printType(checker, type),
          optional: Boolean(parameter.flags & ts.SymbolFlags.Optional) || Boolean(parameter.valueDeclaration?.questionToken) || Boolean(parameter.valueDeclaration?.initializer),
          ...(values ? {values} : {}),
          ...(variants?.some(variant => variant.properties.length) ? {variants} : {}),
        };
      }),
      returnType: printType(checker, checker.getReturnTypeOfSignature(signature)),
      variants: describeVariants(checker, input, declaration),
      types: describeReferencedTypes(checker, input, declaration, [
        ...signature.parameters.slice(1).map(parameter => checker.getTypeOfSymbolAtLocation(parameter, declaration)),
        checker.getReturnTypeOfSignature(signature),
      ]),
    };
  });
}
