import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./getVisibleTreeRows.Bi4KuVRb.js";import{a as o}from"./menuPresentation.C8N_NPik.js";import{n as s,t as c}from"./treePresentation.CZJCd-O1.js";import{n as l}from"./iconGeometry.CadTUZab.js";import{I as u,t as d}from"./Icon.DlaAMtAM.js";import{o as f,r as p}from"./Table.C_x5tq-3.js";var m=e(t(),1);function h(e,t){let n=(0,m.useRef)(new Map),[r,i]=(0,m.useState)(),a=(0,m.useRef)(new Map),o=(0,m.useRef)(null),s=new Set(e.map(e=>e.key));function c(t,n){for(;t!==void 0&&!s.has(t);){let e=n.get(t);t=e===null?void 0:e}return t??e[0]?.key}let l=c(r,a.current),u=new Map(e.map(e=>[e.key,e.parentKey]));function d(e){n.current.get(e)?.focus()}(0,m.useLayoutEffect)(()=>{let e=o.current;if(o.current=null,a.current=u,r!==l&&i(l),!e||e.element.isConnected)return;let n=e.element.ownerDocument,s=n.activeElement;if(s&&s!==n.body&&s!==e.element&&s!==t.current)return;let f=c(e.key,e.parents);f===void 0?t.current?.focus():d(f)});function f(e){return t=>{if(t)return n.current.set(e,t),()=>{t.ownerDocument.activeElement===t&&(o.current={key:e,element:t,parents:u}),n.current.get(e)===t&&n.current.delete(e)}}}return{tabKey:l,focus:d,elements:n,itemRef:f,setFocusedKey:i}}function g(e){let{records:t,getKey:n,getChildren:r,expandedKeys:i,defaultExpandedKeys:o=[],disabled:c=!1,onExpandedKeysChange:l}=e,[d,f]=(0,m.useState)(()=>[...o]),p=(0,m.useRef)(d);(0,m.useLayoutEffect)(()=>{p.current=d},[d]);let h=i??d,g=a(t,{getKey:n,getChildren:r,expandedKeys:h}),[_,v]=(0,m.useState)(()=>[...e.defaultSelectedKeys??[]]),[y,b]=(0,m.useState)(()=>[...e.defaultCheckedKeys??[]]),x=(0,m.useRef)(_),S=(0,m.useRef)(y);(0,m.useLayoutEffect)(()=>{x.current=_,S.current=y},[_,y]);let C=[...new Set(e.selectedKeys??_)];e.multiple||C.splice(1);let w={getKey:n,getChildren:r,checkStrictly:e.checkStrictly,getDisabled:t=>!!(e.getDisabled?.(t)||e.getCheckDisabled?.(t))},T=s(t,{...w,checkedKeys:e.checkedKeys??y});function E(t){let n=g.find(e=>e.key===t);if(c||!e.selectable||!n||e.getDisabled?.(n.record)||e.getSelectable?.(n.record)===!1)return;let r=e.selectedKeys??x.current,i=e.multiple?u(r,{type:`toggle`,value:t}):u(r[0]??null,{type:`toggle`,value:t}),a=Array.isArray(i)?i:i===null?[]:[i];e.selectedKeys===void 0&&(x.current=a,v(a)),e.onSelectedKeysChange?.([...a])}function D(n,r){let i=g.find(e=>e.key===n);if(c||!e.checkable||!i||w.getDisabled(i.record))return;let a=e.checkedKeys??S.current,o=s(t,{...w,checkedKeys:a});if(o.checkedKeys.includes(n)===r&&!o.halfCheckedKeys.includes(n))return;let l=s(t,{...w,checkedKeys:a,action:{key:n,checked:r}});e.checkedKeys===void 0&&(S.current=l.checkedKeys,b(l.checkedKeys)),e.onCheckedKeysChange?.([...l.checkedKeys],[...l.halfCheckedKeys])}function O(o,s){if(c)return;let d=i??p.current,m=a(t,{getKey:n,getChildren:r,expandedKeys:d}).find(e=>e.key===o);if(!m?.expandable||e.getDisabled?.(m.record))return;let h=d.includes(o);if(s===`select`&&h||s===`deselect`&&!h)return;let g=u(d,{type:s,value:o});i===void 0&&(p.current=g,f(g)),l?.([...g])}return{rows:g,expandedKeys:h,selectedKeys:C,...T,select:E,setChecked:D,setExpanded:(e,t)=>O(e,t?`select`:`deselect`),toggle:e=>O(e,`toggle`)}}function _({records:e,getKey:t,getChildren:n,expandedKeys:r,defaultExpandedKeys:i,onExpandedKeysChange:a,selectable:s=!1,multiple:c=!1,selectedKeys:l,defaultSelectedKeys:u,onSelectedKeysChange:d,checkable:f=!1,checkStrictly:p=!1,checkedKeys:_,defaultCheckedKeys:v,onCheckedKeysChange:y,getDisabled:b,getSelectable:x,getCheckDisabled:S,renderSelectionMark:C,renderCheckbox:w,disabled:T=!1,getLabel:E,renderLabel:D,renderIndicator:O,slotClassNames:k,ref:A,onKeyDown:j,onClick:M,onFocusCapture:N,"aria-label":P,"aria-labelledby":F,...I}){let L=g({records:e,getKey:t,getChildren:n,expandedKeys:r,defaultExpandedKeys:i,onExpandedKeysChange:a,disabled:T,selectable:s,multiple:c,selectedKeys:l,defaultSelectedKeys:u,onSelectedKeysChange:d,checkable:f,checkStrictly:p,checkedKeys:_,defaultCheckedKeys:v,onCheckedKeysChange:y,getDisabled:b,getSelectable:x,getCheckDisabled:S}),{rows:R}=L,z=new Map(R.map((e,t)=>[e.key,{row:e,index:t}])),B=new Set(L.selectedKeys),V=new Set(L.checkedKeys),H=new Set(L.halfCheckedKeys),U=(0,m.useRef)({tree:L,disabled:T}),W=(0,m.useRef)(null);(0,m.useImperativeHandle)(A,()=>W.current,[]),(0,m.useLayoutEffect)(()=>{U.current={tree:L,disabled:T}});let{tabKey:G,focus:K,elements:q,itemRef:J,setFocusedKey:Y}=h(R,W);function X(e){let t=e?.closest?.(`[data-slot="tree-item"]`);return t?.closest(`[role="tree"]`)===W.current?t:void 0}function Z(e){return R[Number(e.dataset.treeIndex)]}function Q(e){return!!e?.closest?.(`button,input,select,textarea,a[href],[contenteditable="true"]`)}function ee(e){let t=X(e.target),n=t?Z(t)?.key:void 0;if(j?.(e),e.defaultPrevented||e.nativeEvent.isComposing||U.current.disabled||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||Q(e.target)||!t||e.target!==t||n===void 0||q.current.get(n)!==t)return;let r=U.current.tree;if(!r.rows.find(e=>e.key===n))return;let i=o(r.rows,n,e.key,{selectable:s,checkable:f});([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)||i)&&e.preventDefault(),i?.type===`focus`&&K(i.key),i?.type===`expand`&&r.setExpanded(i.key,i.expanded),i?.type===`select`&&r.select(i.key),i?.type===`check`&&r.setChecked(i.key,!r.checkedKeys.includes(i.key))}function te(e){let t=X(e.target),n=t?Z(t)?.key:void 0,r=e.target.closest(`[data-slot="tree-content"]`);M?.(e),!(e.defaultPrevented||U.current.disabled||Q(e.target)||e.target.closest(`[data-slot="tree-checkbox"]`))&&t&&r&&r.closest(`[data-slot="tree-item"]`)===t&&n!==void 0&&q.current.get(n)===t&&(K(n),e.target.closest(`[data-slot="tree-indicator"]`)||!s?U.current.tree.toggle(n):U.current.tree.select(n))}function $(e){let t=z.get(e);if(!t)throw Error(`Unknown tree item`);return t}function ne(e){let{row:t,index:n}=$(e),r=T||!!b?.(t.record),i=s&&x?.(t.record)!==!1;return{role:`treeitem`,"data-slot":`tree-item`,"data-tree-index":n,"aria-label":E(t.record),"aria-level":t.depth+1,"aria-disabled":r||void 0,"aria-selected":i?B.has(t.key):void 0,"aria-checked":f?H.has(t.key)?`mixed`:V.has(t.key):void 0,"aria-expanded":t.expandable?t.expanded:void 0,tabIndex:t.key===G?0:-1,ref:J(t.key)}}function re(e){let{row:t}=$(e);return{checked:V.has(e),indeterminate:H.has(e),disabled:T||!!(b?.(t.record)||S?.(t.record)),tabIndex:-1,"aria-label":E(t.record),onChange:t=>{t.nativeEvent.defaultPrevented||(K(e),U.current.tree.setChecked(e,t.currentTarget.checked))}}}let ie={...I,ref:W,role:`tree`,"data-ui":`tree`,"aria-disabled":T||void 0,"aria-multiselectable":s?c:void 0,"aria-label":F?P:P??`Дерево`,"aria-labelledby":F,tabIndex:R.length?void 0:0,onKeyDown:ee,onClick:te,onFocusCapture:e=>{let t=X(e.target),n=t?Z(t)?.key:void 0;N?.(e),!e.defaultPrevented&&t&&e.target===t&&n!==void 0&&q.current.get(n)===t&&Y(n)}};return{...L,rootProps:ie,getItemProps:ne,getCheckboxProps:re,contentProps:{"data-slot":`tree-content`},indicatorProps:{"data-slot":`tree-indicator`,"aria-hidden":!0},groupProps:{role:`group`,"data-slot":`tree-group`},checkboxContainerProps:{"data-slot":`tree-checkbox`}}}var v=i();function y(e){let t=_(e),{rows:n}=t,{getLabel:r,renderLabel:i,renderIndicator:a,renderCheckbox:o,checkable:s,slotClassNames:c}=e,l=new Map;for(let u=n.length-1;u>=0;u--){let d=n[u],p=t.getCheckboxProps(d.key),m=l.get(d.key),h=t.getItemProps(d.key),g=h[`aria-selected`],_=(0,v.jsxs)(`li`,{...h,className:c?.item,children:[(0,v.jsxs)(`span`,{...t.contentProps,className:c?.content,children:[d.expandable&&(0,v.jsx)(`span`,{...t.indicatorProps,className:c?.indicator,children:a?a(d):d.expanded?`▾`:`▸`}),s&&(0,v.jsx)(`span`,{...t.checkboxContainerProps,children:o?o(p,d):(0,v.jsx)(f,{...p})}),i?i(d):r(d.record),!s&&g!==void 0&&e.renderSelectionMark?.(g)]}),m?.length?(0,v.jsx)(`ul`,{...t.groupProps,className:c?.group,children:m.reverse()}):null]},`${typeof d.key}:${d.key}`),y=l.get(d.parentKey);y?y.push(_):l.set(d.parentKey,[_])}return(0,v.jsx)(`ul`,{...t.rootProps,children:l.get(null)?.reverse()})}function b({className:e,slotClassNames:t={},renderIndicator:n=()=>(0,v.jsx)(d,{name:`down`,"aria-hidden":`true`}),renderCheckbox:r=e=>(0,v.jsx)(p,{...e}),...i}){let a=(e,t)=>[e,t].filter(Boolean).join(` `);return(0,v.jsx)(y,{renderSelectionMark:l,...i,renderIndicator:n,renderCheckbox:r,className:a(c.root,e),slotClassNames:{item:a(c.item,t.item),content:a(c.content,t.content),group:a(c.group,t.group),indicator:a(c.indicator,t.indicator)}})}var x=[{id:`docs`,label:`Документация`,children:[{id:`start`,label:`Начало`},{id:`components`,label:`Компоненты`,children:[{id:`button`,label:`Button`}]}]}],S={docs:`Документация`,start:`Начало`,components:`Компоненты`,button:`Button`};function C(){let[e,t]=(0,m.useState)([]);return(0,v.jsxs)(`div`,{children:[(0,v.jsx)(b,{records:x,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,selectable:!0,selectedKeys:e,onSelectedKeysChange:t,defaultExpandedKeys:[`docs`],"aria-label":`Разделы документации`}),(0,v.jsx)(`p`,{role:`status`,children:e.length?`Выбран раздел: ${e.map(e=>S[e]).join(`, `)}`:`Раздел не выбран`})]})}var w=`import { useState } from 'react';\r
import { Tree } from '@dreadnought/ui/react';\r
\r
type Node = { id: string; label: string; children?: readonly Node[] };\r
const records: readonly Node[] = [\r
  {\r
    id: 'docs',\r
    label: 'Документация',\r
    children: [\r
      { id: 'start', label: 'Начало' },\r
      { id: 'components', label: 'Компоненты', children: [{ id: 'button', label: 'Button' }] },\r
    ],\r
  },\r
];\r
const labels: Record<string, string> = {\r
  docs: 'Документация',\r
  start: 'Начало',\r
  components: 'Компоненты',\r
  button: 'Button',\r
};\r
\r
export function TreeSelectionDemo() {\r
  const [selected, setSelected] = useState<string[]>([]);\r
  return (\r
    <div>\r
      <Tree\r
        records={records}\r
        getKey={(node) => node.id}\r
        getChildren={(node) => node.children}\r
        getLabel={(node) => node.label}\r
        selectable\r
        selectedKeys={selected}\r
        onSelectedKeysChange={setSelected}\r
        defaultExpandedKeys={['docs']}\r
        aria-label="Разделы документации"\r
      />\r
      <p role="status">\r
        {selected.length\r
          ? \`Выбран раздел: \${selected.map((key) => labels[key]).join(', ')}\`\r
          : 'Раздел не выбран'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,T=[{id:`docs`,label:`Документация`,children:[{id:`start`,label:`Начало`},{id:`components`,label:`Компоненты`,children:[{id:`button`,label:`Button`}]}]}],E={docs:`Документация`,start:`Начало`,components:`Компоненты`,button:`Button`};function D(){let[e,t]=(0,m.useState)(!1),[n,r]=(0,m.useState)([`start`]);return(0,v.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,v.jsx)(p,{checked:e,onChange:e=>t(e.currentTarget.checked),children:`Независимые отметки`}),(0,v.jsx)(b,{records:T,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,checkable:!0,checkStrictly:e,checkedKeys:n,onCheckedKeysChange:r,defaultExpandedKeys:[`docs`],"aria-label":`Отметки разделов`}),(0,v.jsxs)(`p`,{role:`status`,children:[`Отмечены: `,n.map(e=>E[e]).join(`, `)||`ничего`]})]})}var O=`import { useState } from 'react';\r
import { Checkbox, Tree } from '@dreadnought/ui/react';\r
\r
type Node = { id: string; label: string; children?: readonly Node[] };\r
const records: readonly Node[] = [\r
  {\r
    id: 'docs',\r
    label: 'Документация',\r
    children: [\r
      { id: 'start', label: 'Начало' },\r
      { id: 'components', label: 'Компоненты', children: [{ id: 'button', label: 'Button' }] },\r
    ],\r
  },\r
];\r
const labels: Record<string, string> = {\r
  docs: 'Документация',\r
  start: 'Начало',\r
  components: 'Компоненты',\r
  button: 'Button',\r
};\r
\r
export function TreeCheckDemo() {\r
  const [strict, setStrict] = useState(false);\r
  const [checked, setChecked] = useState<string[]>(['start']);\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Checkbox checked={strict} onChange={(event) => setStrict(event.currentTarget.checked)}>\r
        Независимые отметки\r
      </Checkbox>\r
      <Tree\r
        records={records}\r
        getKey={(node) => node.id}\r
        getChildren={(node) => node.children}\r
        getLabel={(node) => node.label}\r
        checkable\r
        checkStrictly={strict}\r
        checkedKeys={checked}\r
        onCheckedKeysChange={setChecked}\r
        defaultExpandedKeys={['docs']}\r
        aria-label="Отметки разделов"\r
      />\r
      <p role="status">Отмечены: {checked.map((key) => labels[key]).join(', ') || 'ничего'}</p>\r
    </div>\r
  );\r
}\r
`,k=[{id:`Проект`,children:[{id:`Исходники`},{id:`Документация`}]}];function A(){let e=_({records:k,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.id,checkable:!0,defaultExpandedKeys:[`Проект`],"aria-label":`Свои папки`,style:{listStyle:`none`,padding:0}});function t(n){return e.rows.filter(e=>e.parentKey===n).map(n=>(0,v.jsxs)(`li`,{...e.getItemProps(n.key),children:[(0,v.jsxs)(`span`,{...e.contentProps,style:{display:`inline-flex`,alignItems:`center`,gap:8},children:[(0,v.jsx)(`span`,{...e.indicatorProps,style:{width:`1em`},children:n.expandable?n.expanded?`−`:`+`:null}),(0,v.jsx)(p,{...e.getCheckboxProps(n.key)}),(0,v.jsx)(`strong`,{children:n.record.id})]}),n.expanded&&(0,v.jsx)(`ul`,{...e.groupProps,style:{listStyle:`none`,paddingInlineStart:24},children:t(n.key)})]},n.key))}return(0,v.jsx)(`ul`,{...e.rootProps,children:t(null)})}var j=`import { useTreeView } from '@dreadnought/react/logic';\r
import { Checkbox } from '@dreadnought/ui/react';\r
\r
type Folder = { id: string; children?: Folder[] };\r
const records: Folder[] = [\r
  { id: 'Проект', children: [{ id: 'Исходники' }, { id: 'Документация' }] },\r
];\r
\r
export function TreeCompositionDemo() {\r
  const tree = useTreeView({\r
    records,\r
    getKey: (folder) => folder.id,\r
    getChildren: (folder) => folder.children,\r
    getLabel: (folder) => folder.id,\r
    checkable: true,\r
    defaultExpandedKeys: ['Проект'],\r
    'aria-label': 'Свои папки',\r
    style: { listStyle: 'none', padding: 0 },\r
  });\r
  function renderRows(parent: string | null) {\r
    return tree.rows\r
      .filter((row) => row.parentKey === parent)\r
      .map((row) => (\r
        <li key={row.key} {...tree.getItemProps(row.key)}>\r
          <span\r
            {...tree.contentProps}\r
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}\r
          >\r
            <span {...tree.indicatorProps} style={{ width: '1em' }}>\r
              {row.expandable ? (row.expanded ? '−' : '+') : null}\r
            </span>\r
            <Checkbox {...tree.getCheckboxProps(row.key)} />\r
            <strong>{row.record.id}</strong>\r
          </span>\r
          {row.expanded && (\r
            <ul {...tree.groupProps} style={{ listStyle: 'none', paddingInlineStart: 24 }}>\r
              {renderRows(row.key)}\r
            </ul>\r
          )}\r
        </li>\r
      ));\r
  }\r
  return <ul {...tree.rootProps}>{renderRows(null)}</ul>;\r
}\r
`,M={...n(`tree`),title:`Tree`,usage:`Для просмотра и выбора узлов иерархии, например папок или разделов. Если выбор должен выглядеть как поле формы со списком, используйте TreeSelect.`,primaryProps:[`records`,`getKey`,`getLabel`,`getChildren`,`selectedKeys`,`onSelectedKeysChange`,`checkable`,`checkedKeys`,`onCheckedKeysChange`],description:`Дерево с раскрытием ветвей, выбором узлов и чекбоксами.`,adapterDescription:`Адаптер сохраняет разметку и поведение без оформления темы.`,notes:[`Стрелки перемещают фокус и раскрывают ветви; Enter выбирает узел, Space переключает отметку.`,`Tab выходит из дерева.`,`selectedKeys и checkedKeys управляются приложением; defaultSelectedKeys и defaultCheckedKeys задают начальное состояние.`,`Загрузка, виртуализация и drag-and-drop пока не реализованы.`],examples:[{id:`selection`,title:`Раскрытие и выбор раздела`,description:`Раскройте «Компоненты» стрелкой, затем выберите Button по названию. Под деревом показан выбранный раздел. Раскрытие ветки и выбор узла — разные действия.`,demo:(0,v.jsx)(C,{}),code:w},{id:`checks`,title:`Связанные и независимые отметки`,description:`Отметьте «Документация»: в обычном режиме отметятся её потомки. Снимите отметку «Начало», чтобы увидеть частично отмеченного родителя. Включите «Независимые отметки»: checkStrictly отключит связь родителя с потомками.`,demo:(0,v.jsx)(D,{}),code:O},{id:`composition`,title:`Своя разметка дерева`,description:`useTreeView объединяет состояние useTree с фокусом, клавиатурой и ARIA. Передайте rootProps, getItemProps, contentProps и groupProps своей разметке; getCheckboxProps подключает отметки. Низкоуровневый useTree остаётся для управления только состоянием.`,demo:(0,v.jsx)(A,{}),code:j}]};function N(){return(0,v.jsx)(r,{component:`tree`,doc:M})}export{N as TreePage,M as treeDoc};