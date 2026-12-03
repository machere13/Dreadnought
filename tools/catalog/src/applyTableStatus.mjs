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

function content(element, ast) {
  return element.children.filter(child => !ts.isJsxText(child) || child.getText(ast).trim());
}

function isTag(node, tag, ast) {
  return ts.isJsxElement(node) && node.openingElement.tagName.getText(ast) === tag;
}

function headerLayout(head, ast) {
  const rows = content(head, ast);
  if (!rows.length || rows.some(row => !isTag(row, 'tr', ast))) {
    throw Error('Expected native header rows');
  }
  const grid = rows.map(() => []);
  function span(cell, field) {
    const attrs = cell.openingElement.attributes.properties;
    if (attrs.some(attr => !ts.isJsxAttribute(attr))) throw Error('Header spreads are ambiguous');
    const matches = attrs.filter(attr => attr.name.getText(ast) === field);
    if (!matches.length) return 1;
    const attr = one(matches, field + ' attribute');
    const value = attr.initializer;
    const literal = value && ts.isJsxExpression(value) ? value.expression : value;
    const number = literal && (ts.isNumericLiteral(literal) || ts.isStringLiteral(literal))
      && /^\d+$/.test(literal.text) ? Number(literal.text) : NaN;
    if (!Number.isSafeInteger(number) || number < 1 || number > 1000) {
      throw Error('Expected a positive literal header ' + field);
    }
    return number;
  }
  for (const [index, row] of rows.entries()) {
    let column = 0;
    const cells = content(row, ast);
    if (cells.some(cell => !isTag(cell, 'th', ast))) throw Error('Expected native header cells');
    for (const cell of cells) {
      while (grid[index][column]) column++;
      const width = span(cell, 'colSpan');
      const height = span(cell, 'rowSpan');
      if (index + height > rows.length) throw Error('Header rowSpan exceeds the number of rows');
      for (let y = index; y < index + height; y++) {
        for (let x = column; x < column + width; x++) {
          if (grid[y][x]) throw Error('Overlapping header spans');
          grid[y][x] = true;
        }
      }
      column += width;
    }
  }
  const width = grid[0].length;
  if (!width || grid.some(row => row.length !== width ||
    Array.from({ length: width }, (_, index) => !row[index]).some(Boolean))) {
    throw Error('Header spans must form a rectangle');
  }
  return { first: rows[0], rowCount: rows.length, width };
}

function returnedExpression(body) {
  let value = body;
  if (ts.isBlock(body)) {
    const returned = one(body.statements.filter(ts.isReturnStatement), 'direct return');
    if (find(body, ts.isReturnStatement).length !== 1) throw Error('Row can have only one return');
    value = returned.expression;
  }
  if (!value) throw Error('Expected a returned row');
  return ts.isParenthesizedExpression(value) ? returnedExpression(value.expression) : value;
}

function insert(at, text) {
  return [at, at, text];
}

function rowEdits(render, ast) {
  const item = render.parameters[0].name.getText(ast);
  const rendered = returnedExpression(render.body);
  const action = `statusTools.action(${item})`;
  if (isTag(rendered, 'tr', ast)) {
    return [insert(rendered.closingElement.getStart(ast), `<td>{${action}}</td>`)];
  }
  const opening = ts.isJsxSelfClosingElement(rendered) ? rendered
    : ts.isJsxElement(rendered) ? rendered.openingElement : null;
  if (!opening || !ts.isIdentifier(opening.tagName)) throw Error('Expected a native or local component row');
  const component = one(ast.statements.filter(node =>
    ts.isFunctionDeclaration(node) && node.name?.text === opening.tagName.text && node.body), 'local row function');
  const parameter = one(component.parameters, 'row function parameter');
  if (!ts.isObjectBindingPattern(parameter.name) || !parameter.type || !ts.isTypeLiteralNode(parameter.type)) {
    throw Error('Local row must destructure an inline props type');
  }
  if (find(component, node => ts.isIdentifier(node) && node.text === 'statusAction').length ||
      opening.attributes.properties.some(attr => !ts.isJsxAttribute(attr) || attr.name.getText(ast) === 'statusAction')) {
    throw Error('Local row action conflicts with existing props');
  }
  const allowed = new Set([component.name, opening.tagName]);
  if (ts.isJsxElement(rendered)) allowed.add(rendered.closingElement.tagName);
  if (component.modifiers?.some(modifier =>
    modifier.kind === ts.SyntaxKind.ExportKeyword || modifier.kind === ts.SyntaxKind.DefaultKeyword) ||
    find(ast, node => ts.isIdentifier(node) && node.text === opening.tagName.text && !allowed.has(node)).length) {
    throw Error('Local row component must be private and used only in this row map');
  }
  const row = returnedExpression(component.body);
  if (!isTag(row, 'tr', ast)) throw Error('Local row must return a native tr');
  return [
    insert(opening.attributes.end, ` statusAction={${action}}`),
    insert(parameter.name.getStart(ast) + 1, 'statusAction' + (parameter.name.elements.length ? ', ' : '')),
    insert(parameter.type.getStart(ast) + 1, "statusAction: import('react').ReactNode; "),
    insert(row.closingElement.getStart(ast), '<td>{statusAction}</td>'),
  ];
}

export function applyTableStatus(source, options) {
  const spec = schema.parse(options);
  if (spec.active === spec.done) throw Error('Active and completed statuses must differ');
  const ast = ts.createSourceFile('src.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw Error('Expected valid TSX input');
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
  const header = headerLayout(one(tags(table, 'thead'), 'thead'), ast);
  const toolbar = one(tags(component, 'div').filter(node =>
    node.openingElement.attributes.properties.some(attr =>
      ts.isJsxAttribute(attr) && attr.name.getText(ast) === 'className' &&
      attr.initializer && ts.isStringLiteral(attr.initializer) &&
      attr.initializer.text.split(/\s+/).includes(spec.toolbarClass))), 'toolbar');
  const body = one(tags(table, 'tbody'), 'tbody');
  const map = one(content(body, ast).filter(node =>
    ts.isJsxExpression(node) && node.expression &&
    ts.isCallExpression(node.expression) && ts.isPropertyAccessExpression(node.expression.expression) &&
    node.expression.expression.expression.getText(ast) === spec.rows &&
    node.expression.expression.name.text === 'map'), 'row map');
  if (content(body, ast).length !== 1) throw Error('Expected only the row map inside tbody');
  const render = one(map.expression.arguments, 'row renderer');
  if (!ts.isArrowFunction(render) || render.parameters.length !== 1 || !ts.isIdentifier(render.parameters[0].name)) {
    throw Error('Expected a single row parameter');
  }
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
    insert(header.first.closingElement.getStart(ast),
      `<th${header.rowCount > 1 ? ` rowSpan={${header.rowCount}}` : ''}>{${json(column)}}</th>`),
    ...rowEdits(render, ast),
    insert(map.expression.getStart(ast), `${spec.rows}.length ? `),
    insert(map.expression.end, ` : statusTools.empty(${header.width + 1})`),
    ...refs.map(ref => [ref.getStart(ast), ref.end, 'statusTools.rows']),
  ];
  edits.sort((a, b) => b[0] - a[0]);
  return edits.reduce((result, [start, end, value]) => result.slice(0, start) + value + result.slice(end), source);
}
