import { z } from 'zod/v4';
import ts from 'typescript';

const name = z.string().regex(/^[A-Za-z_$][\w$]*$/);
const text = z.string().trim().min(1);
const schema = z.strictObject({
  component: name,
  source: name,
  rows: name,
  key: name,
  status: name,
  toolbarClass: text,
  active: text,
  done: text,
  labels: z.strictObject({ filter: text, all: text, action: text, empty: text, column: text }),
});

function find(node, predicate) {
  const found = [];
  function visit(child) {
    if (predicate(child)) found.push(child);
    ts.forEachChild(child, visit);
  }
  visit(node);
  return found;
}

function one(items, description) {
  if (items.length !== 1) throw Error('Expected exactly one ' + description);
  return items[0];
}

function sourceReferences(node, source) {
  if (ts.isIdentifier(node) && node.text === source) return [node];
  if (ts.isConditionalExpression(node)) {
    return [...sourceReferences(node.whenTrue, source), ...sourceReferences(node.whenFalse, source)];
  }
  if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
      node.expression.name.text === 'sort' && ts.isArrayLiteralExpression(node.expression.expression)) {
    const [item] = node.expression.expression.elements;
    if (node.expression.expression.elements.length === 1 && ts.isSpreadElement(item)) {
      return sourceReferences(item.expression, source);
    }
  }
  throw Error('Rows must use the source directly or sort its spread copy');
}

export function applyTableStatus(source, options) {
  const spec = schema.parse(options);
  if (spec.active === spec.done) throw Error('Active and completed statuses must differ');
  const ast = ts.createSourceFile('src.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const component = one(ast.statements.filter(node =>
    ts.isFunctionDeclaration(node) && node.name?.text === spec.component && node.body), 'component');
  for (const identifier of ['useTableStatus', 'statusTools']) {
    if (find(ast, node => ts.isIdentifier(node) && node.text === identifier).length) {
      throw Error('Existing binding conflicts with ' + identifier);
    }
  }
  const rows = one(find(component, node =>
    ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === spec.rows), 'rows declaration');
  const statement = rows.parent.parent;
  if (!rows.initializer || !ts.isVariableStatement(statement) || statement.parent !== component.body) {
    throw Error('Rows must be declared in the component body');
  }
  const refs = sourceReferences(rows.initializer, spec.source);
  if (find(rows.initializer, node => ts.isIdentifier(node) && node.text === spec.source).length !== refs.length) {
    throw Error('Unexpected reference to the source identifier');
  }
  const tags = (node, tag) => find(node, child =>
    ts.isJsxElement(child) && child.openingElement.tagName.getText(ast) === tag);
  const table = one(tags(component, 'table'), 'table');
  const header = one(tags(one(tags(table, 'thead'), 'thead'), 'tr'), 'header row');
  const content = element => element.children.filter(child => !ts.isJsxText(child) || child.getText(ast).trim());
  const cells = content(header);
  if (!cells.length || cells.some(child =>
    !ts.isJsxElement(child) || child.openingElement.tagName.getText(ast) !== 'th' ||
    child.openingElement.attributes.properties.some(attr =>
      !ts.isJsxAttribute(attr) || ['colSpan', 'rowSpan'].includes(attr.name.getText(ast))))) {
    throw Error('Header must contain a single row of native cells without spans');
  }
  const toolbar = one(tags(component, 'div').filter(node =>
    node.openingElement.attributes.properties.some(attr =>
      ts.isJsxAttribute(attr) && attr.name.getText(ast) === 'className' &&
      attr.initializer && ts.isStringLiteral(attr.initializer) &&
      attr.initializer.text.split(/\s+/).includes(spec.toolbarClass))), 'toolbar');
  const body = one(tags(table, 'tbody'), 'tbody');
  const map = one(content(body).filter(node =>
    ts.isJsxExpression(node) && node.expression &&
    ts.isCallExpression(node.expression) && ts.isPropertyAccessExpression(node.expression.expression) &&
    node.expression.expression.expression.getText(ast) === spec.rows &&
    node.expression.expression.name.text === 'map'), 'row map');
  if (content(body).length !== 1) throw Error('Expected only the row map inside tbody');
  const render = one(map.expression.arguments, 'row renderer');
  if (!ts.isArrowFunction(render) || render.parameters.length !== 1 || !ts.isIdentifier(render.parameters[0].name)) {
    throw Error('Expected a single row parameter');
  }
  const row = one(tags(render, 'tr'), 'rendered row');
  const item = render.parameters[0].name.getText(ast);
  const { column, ...labels } = spec.labels;
  const json = JSON.stringify;
  let importAt = source.startsWith('\uFEFF') ? 1 : 0;
  for (const statement of ast.statements) {
    if (!ts.isExpressionStatement(statement) || !ts.isStringLiteral(statement.expression)) break;
    importAt = statement.end;
  }
  const edits = [
    [importAt, importAt, (importAt > 1 ? '\n' : '') + "import { useTableStatus } from './useTableStatus';\n"],
    [statement.getStart(ast), statement.getStart(ast),
      `const statusTools = useTableStatus(${spec.source}, { key: row => row.${spec.key}, status: row => row.${spec.status},
    complete: row => ({ ...row, ${spec.status}: ${json(spec.done)} }), active: ${json(spec.active)},
    done: ${json(spec.done)}, labels: ${json(labels)} });\n  `],
    [toolbar.closingElement.getStart(ast), toolbar.closingElement.getStart(ast), '{statusTools.filter}'],
    [header.closingElement.getStart(ast), header.closingElement.getStart(ast), `<th>{${json(column)}}</th>`],
    [row.closingElement.getStart(ast), row.closingElement.getStart(ast), `<td>{statusTools.action(${item})}</td>`],
    [map.expression.getStart(ast), map.expression.getStart(ast), `${spec.rows}.length ? `],
    [map.expression.end, map.expression.end, ` : statusTools.empty(${cells.length + 1})`],
    ...refs.map(ref => [ref.getStart(ast), ref.end, 'statusTools.rows']),
  ];
  edits.sort((a, b) => b[0] - a[0]);
  return edits.reduce((result, [start, end, value]) => result.slice(0, start) + value + result.slice(end), source);
}
