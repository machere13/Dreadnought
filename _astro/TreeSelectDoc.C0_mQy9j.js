import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./modalPresentation.CgzwLrDr.js";import{t as o}from"./useForm.DU6DSZSX.js";import{t as s}from"./getVisibleTreeRows.Bi4KuVRb.js";import{a as c}from"./menuPresentation.m9t7rN1X.js";import{n as l,t as u}from"./treePresentation.Bszd5oRY.js";import{n as d,t as f}from"./SelectionMark.BRvXK9vk.js";import{n as p,t as m}from"./Icon.BT0ltgzJ.js";import{n as h}from"./useDismissableLayer.zKHcUxZ5.js";import{t as g}from"./Button.COqypZuO.js";import{t as _}from"./Input.CXL5dkuH.js";import{o as v,r as y}from"./Table.CblKc_qk.js";import{t as b}from"./FormField.CFZt6foZ.js";import{t as x}from"./usePickerForm.CfdGu2TA.js";function S(e,t){let n=s(e,t,!0),r=t.searchValue===void 0?``:t.searchValue;if(typeof r!=`string`)throw TypeError(`Tree search must be a string.`);let i=r.trim(),a=i.toLowerCase(),o=[];for(let e of n){let n=t.getLabel(e.record);if(typeof n!=`string`)throw TypeError(`Tree labels must be strings.`);if(!i)continue;let r=t.filterNode?t.filterNode(i,e.record):n.toLowerCase().includes(a);if(typeof r!=`boolean`)throw TypeError(`Tree filter must return a boolean.`);r&&o.push(e.key)}let c=new Map(n.map(e=>[e.key,e])),l=new Set;if(i)for(let e of o){let t=c.get(e);for(;t&&!l.has(t.key);)l.add(t.key),t=t.parentKey===null?void 0:c.get(t.parentKey)}else for(let e of n)l.add(e.key);let u=n.filter(e=>l.has(e.key)),d=new Set;for(let e of u)e.parentKey!==null&&d.add(e.parentKey);let f=[...new Set(i?t.searchExpandedKeys??[...d]:t.expandedKeys??[])],p=new Set(f),m=new Set,h=[];for(let e of u){if(e.parentKey!==null&&(!m.has(e.parentKey)||!p.has(e.parentKey)))continue;m.add(e.key);let t=d.has(e.key);h.push({...e,expandable:t,expanded:t&&p.has(e.key)})}return{allRows:n,rows:h,includedKeys:u.map(e=>e.key),matchedKeys:o,expandedKeys:f}}var C=e(t(),1);function w(e,t,n,r){(0,C.useLayoutEffect)(()=>{let i=t.current,a=n.current,o=a?.querySelector(`[data-slot="viewport"]`),s=a?.ownerDocument.defaultView;if(!e||!i||!a||!o||!s)return;let c=()=>{if(!i.isConnected||!a.isConnected)return;let e=i.getBoundingClientRect(),t=a.ownerDocument.documentElement;if(a.style.width=`${Math.min(e.width,t.clientWidth||s.innerWidth)}px`,o.style.maxHeight=``,!r)return;let n=t.clientHeight||s.innerHeight,c=Math.min(n,Math.max(0,e.top,n-e.bottom)),l=s.getComputedStyle(a),u=[`paddingTop`,`paddingBottom`,`borderTopWidth`,`borderBottomWidth`].reduce((e,t)=>e+(Number.parseFloat(l[t])||0),0),d=Number.parseFloat(s.getComputedStyle(o).maxHeight);o.style.maxHeight=`${Math.max(0,Math.min(Number.isFinite(d)?d:1/0,c-u))}px`},l=e=>{e.target instanceof s.Node&&a.contains(e.target)||c()};c();let u=s.ResizeObserver?new s.ResizeObserver(c):void 0;return u?.observe(i),s.addEventListener(`resize`,c),s.addEventListener(`scroll`,l,!0),()=>{u?.disconnect(),s.removeEventListener(`resize`,c),s.removeEventListener(`scroll`,l,!0)}},[e,t,n,r])}function T(e,t,{id:n,ref:r,placement:i=`bottomLeft`,autoAdjustOverflow:a=!0,required:o,getSelectable:s,...c}){let l=(0,C.useId)(),u=n??l,d=`${u}-tree`,f=(0,C.useRef)(null),p=(0,C.useRef)(null),m=(0,C.useRef)(null),g=(0,C.useRef)(null),_=(0,C.useRef)(!1),v=(0,C.useRef)(0),y=(0,C.useRef)(e),b=(0,C.useRef)(null),[S,T]=(0,C.useState)(!1),[E,D]=(0,C.useState)(`Выбор значения`);y.current=e,(0,C.useImperativeHandle)(r,()=>p.current),(0,C.useLayoutEffect)(()=>{e.open&&c[`aria-label`]===void 0&&!c[`aria-labelledby`]&&D(p.current?.labels?.[0]?.textContent??`Выбор значения`)}),(0,C.useLayoutEffect)(()=>{let n=b.current;b.current=null,n&&!n.isConnected&&!e.disabled&&t&&n.ownerDocument.activeElement===n.ownerDocument.body&&p.current?.focus({preventScroll:!0})}),w(e.open&&t,f,m,a),h(e.open&&t,f,m,f.current,!0,{placement:i,autoAdjustOverflow:a,pointAtCenter:!1,arrow:!1}),x(p,f,{form:c.form,isDirty:()=>!1,confirm:()=>{},reset:()=>{v.current++,_.current=!1,T(!1),e.reset()}}),(0,C.useLayoutEffect)(()=>{v.current++},[e.value,e.open,e.disabled,c.form]),(0,C.useEffect)(()=>{(e.values.length||!o||e.disabled)&&T(!1)},[e.values.length,o,e.disabled]),(0,C.useEffect)(()=>{if(!e.open)return;let t=f.current?.ownerDocument,n=e=>{f.current?.contains(e.target)||y.current.setOpen(!1)};return t?.addEventListener(`pointerdown`,n),()=>t?.removeEventListener(`pointerdown`,n)},[e.open]);function O(){v.current++,e.setOpen(!1),p.current?.focus({preventScroll:!0})}function k(t){e.select(t),!e.readOnly&&s?.(e.allRows.find(e=>e.key===t).record)!==!1&&p.current?.focus({preventScroll:!0})}function A(){_.current=!1,p.current?.focus({preventScroll:!0}),e.setOpen(!0)}function j(t){let n=f.current?.ownerDocument.activeElement;b.current=n&&f.current?.contains(n)?n:null,e.remove(t)}function M(t){t.defaultPrevented||t.nativeEvent.isComposing||t.key!==`Escape`||!e.open||(t.preventDefault(),t.stopPropagation(),O())}function N(e){if(e.defaultPrevented||f.current?.contains(e.relatedTarget))return;b.current=null;let t=v.current;queueMicrotask(()=>{let e=f.current;e&&t===v.current&&!e.contains(e.ownerDocument.activeElement)&&y.current.setOpen(!1)})}return{fieldId:u,popupId:d,root:f,field:p,popup:m,tree:g,focusRequested:_,nativeInvalid:S,setNativeInvalid:T,nativeLabel:E,close:O,choose:k,openTree:A,remove:j,blur:N,keyDown:M}}function E(e,t){if(t!==Array.isArray(e))throw TypeError(`TreeSelect value must match multiple mode.`);let n=Array.isArray(e)?e:e===null?[]:[e];for(let e of n)if(typeof e!=`string`&&(typeof e!=`number`||!Number.isFinite(e)))throw TypeError(`TreeSelect keys must be strings or finite numbers.`);return[...new Set(n)]}function D(e,t,n,r,i){let a=new Map(e.map(e=>[e.key,e])),o=new Set(t);return t.flatMap(e=>{let t=a.get(e),s=t?.parentKey!==null&&t?.parentKey!==void 0?a.get(t.parentKey):void 0;return r&&t&&s&&o.has(s.key)&&!i(t.record)&&!i(s.record)?[]:[{key:e,record:t?.record,label:t?n(t.record):String(e)}]})}function O(e){let t=!!e.multiple,n=typeof e.showSearch==`object`?e.showSearch:void 0,r=e.value===void 0?e.defaultValue===void 0?t?[]:null:e.defaultValue:e.value,[i,a]=(0,C.useState)(()=>({value:r,expanded:e.defaultExpandedKeys??[],search:n?.defaultSearchValue??``,searchExpansion:null,open:!(!e.defaultOpen||e.disabled)})),o=(0,C.useRef)(i),s=(0,C.useRef)(e);s.current=e;let c=(0,C.useRef)(!0),u=e.value===void 0?i.value:e.value,d=(0,C.useMemo)(()=>E(u,t),[u,t]),f=e.showSearch?n?.searchValue??i.search:``,m=e.expandedKeys??i.expanded,h=(0,C.useMemo)(()=>S(e.records,{getKey:e.getKey,getChildren:e.getChildren,getLabel:e.getLabel,expandedKeys:m,searchValue:f,filterNode:n?.filterNode,searchExpandedKeys:i.searchExpansion?.query===f?i.searchExpansion.keys:void 0}),[e.records,e.getKey,e.getChildren,e.getLabel,m,f,n?.filterNode,i.searchExpansion]),g=(0,C.useMemo)(()=>new Map(h.allRows.map(e=>[e.key,e])),[h.allRows]),_=(0,C.useRef)(g);_.current=g;let v=(0,C.useMemo)(()=>l(e.records,{getKey:e.getKey,getChildren:e.getChildren,checkedKeys:t?d:[],checkStrictly:e.checkStrictly,getDisabled:t=>!!(e.getDisabled?.(t)||e.getCheckDisabled?.(t))}),[e.records,e.getKey,e.getChildren,d,t,e.checkStrictly,e.getDisabled,e.getCheckDisabled]),y=D(h.allRows,t?v.checkedKeys:d,e.getLabel,t&&!e.checkStrictly,t=>!!(e.getDisabled?.(t)||e.getCheckDisabled?.(t)));function b(e){c.current&&(o.current={...o.current,...e},a(o.current))}function x(){return s.current.value===void 0?o.current.value:s.current.value}function w(){return!c.current||s.current.disabled||s.current.readOnly}function T(e){return!!(s.current.getDisabled?.(e)||s.current.getCheckDisabled?.(e))}function O(e){if(w())return;let t=s.current,n=E(e,!!t.multiple),r=E(x(),!!t.multiple);r.length===n.length&&r.every((e,t)=>e===n[t])||(t.value===void 0&&b({value:t.multiple?[...n]:n[0]??null}),t.multiple?t.onValueChange?.([...n]):t.onValueChange?.(n[0]??null))}function k(e){let t=s.current;!c.current||e&&t.disabled||e===(t.open??o.current.open)||(t.open===void 0&&b({open:e}),t.onOpenChange?.(e))}function A(e){let t=s.current,n=_.current.get(e);w()||t.multiple||!n||t.getDisabled?.(n.record)||t.getSelectable?.(n.record)===!1||(O(e),k(!1))}function j(e,t){let n=s.current,r=_.current.get(e);!w()&&n.multiple&&r&&!T(r.record)&&O(l(n.records,{getKey:n.getKey,getChildren:n.getChildren,checkedKeys:E(x(),!0),checkStrictly:n.checkStrictly,getDisabled:T,action:{key:e,checked:t}}).checkedKeys)}function M(e){if(w())return;let t=s.current,n=_.current.get(e);if(!(n&&(t.getDisabled?.(n.record)||t.multiple&&T(n.record)))){if(t.multiple&&n)j(e,!1);else{let n=E(x(),!!t.multiple);if(!n.includes(e))return;O(t.multiple?p(n,{type:`deselect`,value:e}):null)}}}function N(){s.current.allowClear!==!1&&O(s.current.multiple?[]:null)}function P(){let e=s.current,t=typeof e.showSearch==`object`?e.showSearch:void 0;return e.showSearch?t?.searchValue??o.current.search:``}function F(e){let t=s.current;if(w()||!t.showSearch)return;if(typeof e!=`string`)throw TypeError(`Tree search must be a string.`);let n=typeof t.showSearch==`object`?t.showSearch:void 0;e!==P()&&(n?.searchValue===void 0&&b({search:e,searchExpansion:null}),n?.onSearch?.(e)),k(!0)}function I(e,t){let n=s.current,r=_.current.get(e);if(!c.current||n.disabled||!r?.expandable||n.getDisabled?.(r.record))return;let i=P(),a=typeof n.showSearch==`object`?n.showSearch:void 0,l=S(n.records,{getKey:n.getKey,getChildren:n.getChildren,getLabel:n.getLabel,expandedKeys:n.expandedKeys??o.current.expanded,searchValue:i,filterNode:a?.filterNode,searchExpandedKeys:o.current.searchExpansion?.query===i?o.current.searchExpansion.keys:void 0});if(l.expandedKeys.includes(e)===t)return;let u=p(l.expandedKeys,{type:t?`select`:`deselect`,value:e});i.trim()?b({searchExpansion:{query:i,keys:u}}):(n.expandedKeys===void 0&&b({expanded:u}),n.onExpandedKeysChange?.([...u]))}function L(){if(!c.current)return;let e=s.current;b({value:e.value===void 0?e.defaultValue===void 0?e.multiple?[]:null:e.defaultValue:e.value,search:``,searchExpansion:null,expanded:e.defaultExpandedKeys??[],open:!(!e.defaultOpen||e.disabled)})}return(0,C.useLayoutEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]),(0,C.useLayoutEffect)(()=>{e.disabled&&o.current.open&&b({open:!1})},[e.disabled]),{value:u,values:d,...h,...v,tags:y,searchValue:f,open:!!((e.open??i.open)&&!e.disabled),multiple:t,checkStrictly:!!e.checkStrictly,disabled:!!e.disabled,readOnly:!!e.readOnly,invalid:!!e.invalid,select:A,check:j,remove:M,clear:N,reset:L,setExpanded:I,setSearch:F,setOpen:k}}var k=i();function A({model:e,options:t,tree:n,focusRequested:r,choose:i}){let a=(0,C.useRef)(new Map),o=(0,C.useRef)(new Map),s=(0,C.useRef)(null),l=e.rows.filter(e=>!t.getDisabled?.(e.record)),[u,d]=(0,C.useState)(l[0]?.key),f=t.slotClassNames??{};function p(e){d(e);let t=e===void 0?n.current:a.current.get(e);t?.focus({preventScroll:!0});let r=n.current?.parentElement;if(!t||!r)return;let i=t.getBoundingClientRect(),o=r.getBoundingClientRect();i.top<o.top?r.scrollTop+=i.top-o.top:i.bottom>o.bottom&&(r.scrollTop+=i.bottom-o.bottom)}(0,C.useEffect)(()=>{let t=u,i=new Set(l.map(e=>e.key));for(;t!==void 0&&!i.has(t);)t=o.current.get(t)??void 0;t??=l[0]?.key;let c=s.current;s.current=null;let f=n.current?.ownerDocument,m=c&&!c.isConnected&&(f?.activeElement===f?.body||f?.activeElement===n.current),h=t!==u&&u!==void 0&&f?.activeElement===a.current.get(u);r.current||m||h?(r.current=!1,p(t)):t!==u&&d(t),o.current=new Map(e.allRows.map(e=>[e.key,e.parentKey]))});let m=new Map;for(let n of[...e.rows].reverse()){let r=t.getLabel(n.record),o=e.multiple?void 0:e.values.includes(n.key),h=!!t.getDisabled?.(n.record),g=e.checkedKeys.includes(n.key),_=e.halfCheckedKeys.includes(n.key),v=m.get(n.key),y=(0,k.jsxs)(`li`,{role:`treeitem`,"aria-label":r,"aria-level":n.depth+1,"aria-expanded":n.expandable?n.expanded:void 0,"aria-disabled":h||void 0,"aria-checked":e.multiple?_?`mixed`:g:void 0,"aria-selected":o,tabIndex:!h&&u===n.key?0:-1,className:f.item,"data-slot":`item`,ref:e=>{let t=a.current.get(n.key);!e&&t&&t.ownerDocument.activeElement===t&&(s.current=t),e?a.current.set(n.key,e):a.current.delete(n.key)},onFocus:e=>{e.target===e.currentTarget&&d(n.key)},onClick:t=>{h||t.defaultPrevented||t.target!==t.currentTarget||(p(n.key),e.multiple?e.check(n.key,!g):i(n.key))},onKeyDown:t=>{if(t.target!==t.currentTarget||t.defaultPrevented||t.nativeEvent.isComposing||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||h)return;let r=c(l,n.key,t.key,{selectable:!e.multiple,checkable:e.multiple});if(e.multiple&&t.key===`Enter`){t.preventDefault(),e.check(n.key,!g);return}[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(t.key)&&t.preventDefault(),r&&(t.preventDefault(),r.type===`focus`?p(r.key):r.type===`expand`?e.setExpanded(r.key,r.expanded):r.type===`check`?e.check(r.key,!g):i(r.key))},children:[(0,k.jsxs)(`div`,{"data-slot":`content`,className:f.content,onClick:t=>{h||t.defaultPrevented||t.target.closest(`button, input, label, select, textarea, a[href], [contenteditable="true"]`)||(p(n.key),e.multiple?e.check(n.key,!g):i(n.key))},children:[n.expandable&&t.renderAction?.({action:`expand`,className:f.indicator,type:`button`,tabIndex:-1,disabled:h,"aria-label":`${n.expanded?`Свернуть`:`Развернуть`} ${r}`,onClick:()=>{p(n.key),e.setExpanded(n.key,!n.expanded)},children:n.expanded?`−`:`+`}),e.multiple&&(0,k.jsx)(`span`,{"data-slot":`tree-checkbox`,children:t.renderCheckbox?.({checked:g,indeterminate:_,disabled:h||e.readOnly||!!t.getCheckDisabled?.(n.record),tabIndex:-1,"aria-label":r,onChange:t=>{p(n.key),e.check(n.key,t.target.checked)}},n)}),(0,k.jsx)(`span`,{children:t.renderLabel?.(n)??r}),o!==void 0&&t.renderSelectionMark?.(o)]}),v&&(0,k.jsx)(`ul`,{role:`group`,className:f.group,children:v})]},`${typeof n.key}:${n.key}`),b=m.get(n.parentKey)??[];b.unshift(y),m.set(n.parentKey,b)}return(0,k.jsxs)(`ul`,{ref:n,role:`tree`,"aria-label":t[`aria-label`],"aria-labelledby":t[`aria-labelledby`],"aria-multiselectable":e.multiple||void 0,tabIndex:l.length?-1:0,className:f.tree,children:[m.get(null),!e.rows.length&&(0,k.jsx)(`li`,{role:`presentation`,className:f.empty,children:t.emptyContent??`Нет результатов`})]})}function j(e,{tagRender:t,getDisabled:n,getCheckDisabled:r,renderAction:i,slotClassNames:a,remove:o}){return e.tags.map(s=>(0,k.jsx)(`span`,{"data-slot":`tag`,className:a.tag,children:t?t(s,{disabled:e.disabled||e.readOnly||!!(s.record&&(n?.(s.record)||r?.(s.record))),onRemove:()=>o(s.key),removeLabel:`Удалить ${s.label}`}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`span`,{className:a.tagLabel,children:s.label}),!e.readOnly&&i({action:`remove`,type:`button`,"aria-label":`Удалить ${s.label}`,disabled:e.disabled||!!(s.record&&(n?.(s.record)||r?.(s.record))),onClick:()=>o(s.key),children:`×`})]})},`${typeof s.key}:${s.key}`))}function M({records:e,getKey:t,getChildren:n,getLabel:r,getDisabled:i,getCheckDisabled:a,getSelectable:o,value:s,defaultValue:c,onValueChange:l,multiple:u,checkStrictly:f,expandedKeys:p,defaultExpandedKeys:m,onExpandedKeysChange:h,showSearch:g,open:_,defaultOpen:y,onOpenChange:b,disabled:x,readOnly:S,required:w,invalid:E,allowClear:D=!0,placement:M,autoAdjustOverflow:N,emptyContent:P,tagRender:F,slotClassNames:I={},renderField:L=e=>(0,k.jsx)(`input`,{...e}),renderAction:R=({action:e,...t})=>(0,k.jsx)(`button`,{...t}),renderSelectionMark:z,renderCheckbox:B=e=>(0,k.jsx)(v,{...e}),renderLabel:ee,className:V,style:H,ref:te,id:ne,name:U,onKeyDown:re,onBlur:ie,onClick:W,onInvalid:ae,...G}){let K=(0,C.useContext)(d),q=O({records:e,getKey:t,getChildren:n,getLabel:r,getDisabled:i,getCheckDisabled:a,getSelectable:o,value:s,defaultValue:c,onValueChange:l,multiple:u,checkStrictly:f,expandedKeys:p,defaultExpandedKeys:m,onExpandedKeysChange:h,showSearch:g,open:_,defaultOpen:y,onOpenChange:b,disabled:x||!K,readOnly:S,required:w,invalid:E,allowClear:D}),{fieldId:oe,popupId:J,root:se,field:Y,popup:ce,tree:X,focusRequested:Z,nativeInvalid:Q,setNativeInvalid:le,nativeLabel:ue,close:de,choose:fe,openTree:$,remove:pe,blur:me,keyDown:he}=T(q,K,{id:ne,ref:te,placement:M,autoAdjustOverflow:N,required:w,getSelectable:o,form:G.form,"aria-label":G[`aria-label`],"aria-labelledby":G[`aria-labelledby`]}),ge={records:e,getKey:t,getChildren:n,getLabel:r,getDisabled:i,getCheckDisabled:a,getSelectable:o,renderAction:R,renderSelectionMark:z,renderCheckbox:B,renderLabel:ee,emptyContent:P,slotClassNames:I,"aria-label":G[`aria-label`]??(G[`aria-labelledby`]?void 0:ue),"aria-labelledby":G[`aria-labelledby`]};return(0,k.jsxs)(`div`,{ref:se,"data-ui":`tree-select`,"data-disabled":q.disabled||void 0,"data-invalid":q.invalid||Q||G[`aria-invalid`]!==void 0&&G[`aria-invalid`]!==!1&&G[`aria-invalid`]!==`false`||void 0,className:[V,I.root].filter(Boolean).join(` `),style:H,onKeyDown:he,onBlur:me,children:[(0,k.jsxs)(`div`,{"data-slot":`field`,className:I.field,children:[(0,k.jsxs)(`div`,{"data-slot":`selection`,className:I.selection,children:[q.multiple&&j(q,{tagRender:F,getDisabled:i,getCheckDisabled:a,renderAction:R,slotClassNames:I,remove:pe}),L({...G,placeholder:q.multiple&&q.tags.length>0?void 0:G.placeholder,id:oe,ref:e=>{Y.current=e},type:`text`,role:`combobox`,autoComplete:G.autoComplete??`off`,value:g&&q.open&&!q.readOnly?q.searchValue:q.multiple?``:q.tags[0]?.label??``,disabled:q.disabled,readOnly:q.readOnly||!g,"aria-expanded":q.open,"aria-haspopup":`tree`,"aria-controls":q.open?J:void 0,"aria-required":w||G[`aria-required`],"aria-invalid":q.invalid||Q||G[`aria-invalid`],onChange:e=>q.setSearch(e.target.value),onBlur:ie,onClick:e=>{W?.(e),e.defaultPrevented||$()},onKeyDown:e=>{re?.(e),!(e.defaultPrevented||e.nativeEvent.isComposing||q.disabled)&&(e.key!==`ArrowDown`||e.ctrlKey||e.metaKey||e.shiftKey||(e.preventDefault(),q.open?(X.current?.querySelector(`[role="treeitem"][tabindex="0"]`)??X.current)?.focus({preventScroll:!0}):(Z.current=!0,q.setOpen(!0))))}})]}),(0,k.jsxs)(`div`,{"data-slot":`actions`,className:I.actions,children:[D&&q.values.length>0&&!q.readOnly&&R({action:`clear`,type:`button`,"aria-label":`Очистить выбор`,disabled:q.disabled,onClick:()=>{q.clear(),Y.current?.focus({preventScroll:!0})},children:`×`}),R({action:`toggle`,type:`button`,"aria-label":`Открыть дерево`,"aria-expanded":q.open,"aria-haspopup":`tree`,disabled:q.disabled,onClick:()=>{q.open?de():$()},children:`⌄`})]})]}),(0,k.jsxs)(`select`,{"aria-hidden":`true`,tabIndex:-1,form:G.form,required:w&&!S,disabled:q.disabled,value:q.values.length?`selected`:``,onChange:()=>{},style:{position:`absolute`,width:1,height:1,opacity:0,pointerEvents:`none`},onInvalid:e=>{if(e.preventDefault(),le(!0),Y.current?.focus({preventScroll:!0}),Y.current){let t={...e,currentTarget:Y.current,target:Y.current};ae?.(t)}},children:[(0,k.jsx)(`option`,{value:``}),(0,k.jsx)(`option`,{value:`selected`})]}),U!==void 0&&q.values.map(e=>(0,k.jsx)(`input`,{type:`hidden`,name:U,form:G.form,value:String(e),disabled:q.disabled},`${typeof e}:${e}`)),q.open&&K&&(0,k.jsx)(`div`,{ref:ce,id:J,popover:`manual`,"data-slot":`popup`,className:I.popup,style:{position:`fixed`,inset:`auto`,margin:0,boxSizing:`border-box`},children:(0,k.jsx)(`div`,{"data-slot":`viewport`,className:I.viewport,children:(0,k.jsx)(A,{model:q,options:ge,tree:X,focusRequested:Z,choose:fe})})})]})}var N={root:`_root_111tu_3`,field:`_field_111tu_15`,selection:`_selection_111tu_75`,tag:`_tag_111tu_97`,actions:`_actions_111tu_133`,tagLabel:`_tagLabel_111tu_167`,popup:`_popup_111tu_219`,viewport:`_viewport_111tu_265`,indicator:`_indicator_111tu_285`,empty:`_empty_111tu_295`},P={root:`dreadnought-tree-select dreadnought-text-treeselect ${N.root}`,slots:{field:N.field,selection:N.selection,tag:N.tag,tagLabel:N.tagLabel,popup:N.popup,viewport:N.viewport,tree:u.root,item:u.item,content:u.content,group:u.group,indicator:`${u.indicator} ${N.indicator}`,empty:N.empty,actions:N.actions}};function F({action:e,children:t,...n}){return(0,k.jsx)(g,{...n,variant:`ghosted`,size:`compact`,icon:(0,k.jsx)(m,{name:e===`toggle`||e===`expand`?`down`:`close`})})}function I({className:e,slotClassNames:t,...n}){let r=Object.fromEntries(Object.entries(P.slots).map(([e,n])=>[e,[n,t?.[e]].filter(Boolean).join(` `)]));return(0,k.jsx)(M,{...n,className:[P.root,e].filter(Boolean).join(` `),slotClassNames:{...t,...r},renderField:e=>(0,k.jsx)(_,{...e,type:`text`,variant:`borderless`}),renderAction:e=>(0,k.jsx)(F,{...e}),renderCheckbox:e=>(0,k.jsx)(y,{...e}),renderSelectionMark:f})}var L=[{id:`dev`,label:`Разработка`,children:[{id:`front`,label:`Frontend`},{id:`back`,label:`Backend`}]},{id:`design`,label:`Дизайн`}];function R(){let e=(0,C.useId)(),[t,n]=(0,C.useState)(null),r=L.flatMap(e=>[e,...e.children??[]]).find(e=>e.id===t);return(0,k.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,k.jsx)(`p`,{id:e,children:`Команда`}),(0,k.jsx)(I,{records:L,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,defaultExpandedKeys:[`dev`],"aria-labelledby":e,placeholder:`Выберите команду`,value:t,onValueChange:n}),(0,k.jsx)(`p`,{role:`status`,children:r?`Команда: ${r.label} (${t})`:`Команда не выбрана`})]})}var z=`import { useId, useState } from 'react';\r
import { TreeSelect } from '@dreadnought/ui/react';\r
\r
type Team = { id: string; label: string; children?: readonly Team[] };\r
const records: readonly Team[] = [\r
  {\r
    id: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { id: 'front', label: 'Frontend' },\r
      { id: 'back', label: 'Backend' },\r
    ],\r
  },\r
  { id: 'design', label: 'Дизайн' },\r
];\r
\r
export function TreeSelectDemo() {\r
  const id = useId();\r
  const [value, setValue] = useState<string | null>(null);\r
  const selected = records\r
    .flatMap((team) => [team, ...(team.children ?? [])])\r
    .find((team) => team.id === value);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p id={id}>Команда</p>\r
      <TreeSelect<Team, string>\r
        records={records}\r
        getKey={(team) => team.id}\r
        getChildren={(team) => team.children}\r
        getLabel={(team) => team.label}\r
        defaultExpandedKeys={['dev']}\r
        aria-labelledby={id}\r
        placeholder="Выберите команду"\r
        value={value}\r
        onValueChange={setValue}\r
      />\r
      <p role="status">\r
        {selected ? \`Команда: \${selected.label} (\${value})\` : 'Команда не выбрана'}\r
      </p>\r
    </div>\r
  );\r
}\r
`,B=[{id:`dev`,label:`Разработка`,children:[{id:`front`,label:`Frontend`},{id:`back`,label:`Backend`}]},{id:`design`,label:`Дизайн`}];function ee(){let e=(0,C.useId)(),[t,n]=(0,C.useState)([]),r=B.flatMap(e=>[e,...e.children??[]]).filter(e=>t.includes(e.id));return(0,k.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,k.jsx)(`p`,{id:e,children:`Связанный выбор`}),(0,k.jsx)(I,{records:B,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,defaultExpandedKeys:[`dev`],multiple:!0,showSearch:!0,value:t,onValueChange:n,"aria-labelledby":e,placeholder:`Выберите команды`}),(0,k.jsxs)(`p`,{role:`status`,children:[`Команды: `,r.length?r.map(e=>e.label).join(`, `):`не выбраны`,`. Ключи: `,(0,k.jsx)(`code`,{children:JSON.stringify(t)})]})]})}var V=`import { useId, useState } from 'react';\r
import { TreeSelect } from '@dreadnought/ui/react';\r
\r
type Team = { id: string; label: string; children?: readonly Team[] };\r
const records: readonly Team[] = [\r
  {\r
    id: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { id: 'front', label: 'Frontend' },\r
      { id: 'back', label: 'Backend' },\r
    ],\r
  },\r
  { id: 'design', label: 'Дизайн' },\r
];\r
\r
export function TreeSelectMultipleDemo() {\r
  const id = useId();\r
  const [value, setValue] = useState<string[]>([]);\r
  const selected = records\r
    .flatMap((team) => [team, ...(team.children ?? [])])\r
    .filter((team) => value.includes(team.id));\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p id={id}>Связанный выбор</p>\r
      <TreeSelect<Team, string>\r
        records={records}\r
        getKey={(team) => team.id}\r
        getChildren={(team) => team.children}\r
        getLabel={(team) => team.label}\r
        defaultExpandedKeys={['dev']}\r
        multiple\r
        showSearch\r
        value={value}\r
        onValueChange={setValue}\r
        aria-labelledby={id}\r
        placeholder="Выберите команды"\r
      />\r
      <p role="status">\r
        Команды: {selected.length ? selected.map((team) => team.label).join(', ') : 'не выбраны'}.\r
        Ключи: <code>{JSON.stringify(value)}</code>\r
      </p>\r
    </div>\r
  );\r
}\r
`,H=[{id:`dev`,label:`Разработка`,children:[{id:`front`,label:`Frontend`},{id:`back`,label:`Backend`}]},{id:`design`,label:`Дизайн`}];function te(){let e=(0,C.useId)(),[t,n]=(0,C.useState)([]),r=H.flatMap(e=>[e,...e.children??[]]).filter(e=>t.includes(e.id));return(0,k.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,k.jsx)(`p`,{id:e,children:`Независимый выбор`}),(0,k.jsx)(I,{records:H,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,defaultExpandedKeys:[`dev`],multiple:!0,checkStrictly:!0,showSearch:!0,value:t,onValueChange:n,"aria-labelledby":e,placeholder:`Выберите команды`}),(0,k.jsxs)(`p`,{role:`status`,children:[`Команды: `,r.length?r.map(e=>e.label).join(`, `):`не выбраны`,`. Ключи: `,(0,k.jsx)(`code`,{children:JSON.stringify(t)})]})]})}var ne=`import { useId, useState } from 'react';\r
import { TreeSelect } from '@dreadnought/ui/react';\r
\r
type Team = { id: string; label: string; children?: readonly Team[] };\r
const records: readonly Team[] = [\r
  {\r
    id: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { id: 'front', label: 'Frontend' },\r
      { id: 'back', label: 'Backend' },\r
    ],\r
  },\r
  { id: 'design', label: 'Дизайн' },\r
];\r
\r
export function TreeSelectStrictDemo() {\r
  const id = useId();\r
  const [value, setValue] = useState<string[]>([]);\r
  const selected = records\r
    .flatMap((team) => [team, ...(team.children ?? [])])\r
    .filter((team) => value.includes(team.id));\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p id={id}>Независимый выбор</p>\r
      <TreeSelect<Team, string>\r
        records={records}\r
        getKey={(team) => team.id}\r
        getChildren={(team) => team.children}\r
        getLabel={(team) => team.label}\r
        defaultExpandedKeys={['dev']}\r
        multiple\r
        checkStrictly\r
        showSearch\r
        value={value}\r
        onValueChange={setValue}\r
        aria-labelledby={id}\r
        placeholder="Выберите команды"\r
      />\r
      <p role="status">\r
        Команды: {selected.length ? selected.map((team) => team.label).join(', ') : 'не выбраны'}.\r
        Ключи: <code>{JSON.stringify(value)}</code>\r
      </p>\r
    </div>\r
  );\r
}\r
`,U=[{id:`dev`,label:`Разработка`,children:[{id:`front`,label:`Frontend`},{id:`back`,label:`Backend`}]},{id:`design`,label:`Дизайн`}];function re(){let e=(0,C.useId)(),[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null);return(0,k.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,k.jsx)(`p`,{id:e,children:`Поиск команды`}),(0,k.jsx)(I,{records:U,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,defaultExpandedKeys:[`dev`],"aria-labelledby":e,showSearch:{searchValue:t,onSearch:n},value:r,onValueChange:i,placeholder:`Найдите команду`,emptyContent:`Команды не найдены`}),(0,k.jsxs)(`p`,{children:[`Текст поиска: `,t||`пусто`]}),(0,k.jsxs)(`p`,{role:`status`,children:[`Выбранный ключ: `,r??`нет`]})]})}var ie=`import { useId, useState } from 'react';\r
import { TreeSelect } from '@dreadnought/ui/react';\r
\r
type Team = { id: string; label: string; children?: readonly Team[] };\r
const records: readonly Team[] = [\r
  {\r
    id: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { id: 'front', label: 'Frontend' },\r
      { id: 'back', label: 'Backend' },\r
    ],\r
  },\r
  { id: 'design', label: 'Дизайн' },\r
];\r
\r
export function TreeSelectSearchDemo() {\r
  const id = useId();\r
  const [search, setSearch] = useState('');\r
  const [value, setValue] = useState<string | null>(null);\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p id={id}>Поиск команды</p>\r
      <TreeSelect<Team, string>\r
        records={records}\r
        getKey={(team) => team.id}\r
        getChildren={(team) => team.children}\r
        getLabel={(team) => team.label}\r
        defaultExpandedKeys={['dev']}\r
        aria-labelledby={id}\r
        showSearch={{ searchValue: search, onSearch: setSearch }}\r
        value={value}\r
        onValueChange={setValue}\r
        placeholder="Найдите команду"\r
        emptyContent="Команды не найдены"\r
      />\r
      <p>Текст поиска: {search || 'пусто'}</p>\r
      <p role="status">Выбранный ключ: {value ?? 'нет'}</p>\r
    </div>\r
  );\r
}\r
`,W={records:[{id:`dev`,label:`Разработка`,children:[{id:`front`,label:`Frontend`},{id:`back`,label:`Backend`}]},{id:`design`,label:`Дизайн`}],getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,defaultExpandedKeys:[`dev`]};function ae(){return(0,k.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{children:`Недоступный выбор`}),(0,k.jsx)(I,{...W,disabled:!0,defaultValue:`front`,"aria-label":`Недоступный выбор`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{children:`Только просмотр`}),(0,k.jsx)(I,{...W,readOnly:!0,defaultValue:`front`,"aria-label":`Только просмотр`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{children:`Нет доступных команд`}),(0,k.jsx)(I,{...W,getDisabled:()=>!0,"aria-label":`Нет доступных команд`,placeholder:`Все узлы недоступны`})]})]})}var G=`import { TreeSelect } from '@dreadnought/ui/react';\r
\r
type Team = { id: string; label: string; children?: readonly Team[] };\r
const records: readonly Team[] = [\r
  {\r
    id: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { id: 'front', label: 'Frontend' },\r
      { id: 'back', label: 'Backend' },\r
    ],\r
  },\r
  { id: 'design', label: 'Дизайн' },\r
];\r
\r
const treeProps = {\r
  records,\r
  getKey: (team: Team) => team.id,\r
  getChildren: (team: Team) => team.children,\r
  getLabel: (team: Team) => team.label,\r
  defaultExpandedKeys: ['dev'],\r
};\r
\r
export function TreeSelectStatesDemo() {\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <div>\r
        <p>Недоступный выбор</p>\r
        <TreeSelect {...treeProps} disabled defaultValue="front" aria-label="Недоступный выбор" />\r
      </div>\r
      <div>\r
        <p>Только просмотр</p>\r
        <TreeSelect {...treeProps} readOnly defaultValue="front" aria-label="Только просмотр" />\r
      </div>\r
      <div>\r
        <p>Нет доступных команд</p>\r
        <TreeSelect\r
          {...treeProps}\r
          getDisabled={() => true}\r
          aria-label="Нет доступных команд"\r
          placeholder="Все узлы недоступны"\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`,K=[{id:`dev`,label:`Разработка`,children:[{id:`front`,label:`Frontend`},{id:`back`,label:`Backend`}]},{id:`design`,label:`Дизайн`}];function q(){let e=(0,C.useId)(),[t,n]=(0,C.useState)(`archived`);return(0,k.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,k.jsx)(`p`,{id:e,children:`Сохранённая команда`}),(0,k.jsx)(I,{records:K,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,defaultExpandedKeys:[`dev`],value:t,onValueChange:n,"aria-labelledby":e,placeholder:`Выберите команду`}),(0,k.jsxs)(`p`,{role:`status`,children:[`Сохранённый ключ: `,t??`нет`]})]})}var oe=`import { useId, useState } from 'react';\r
import { TreeSelect } from '@dreadnought/ui/react';\r
\r
type Team = { id: string; label: string; children?: readonly Team[] };\r
const records: readonly Team[] = [\r
  {\r
    id: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { id: 'front', label: 'Frontend' },\r
      { id: 'back', label: 'Backend' },\r
    ],\r
  },\r
  { id: 'design', label: 'Дизайн' },\r
];\r
\r
export function TreeSelectUnknownDemo() {\r
  const id = useId();\r
  const [value, setValue] = useState<string | null>('archived');\r
  return (\r
    <div style={{ display: 'grid', gap: 12 }}>\r
      <p id={id}>Сохранённая команда</p>\r
      <TreeSelect<Team, string>\r
        records={records}\r
        getKey={(team) => team.id}\r
        getChildren={(team) => team.children}\r
        getLabel={(team) => team.label}\r
        defaultExpandedKeys={['dev']}\r
        value={value}\r
        onValueChange={setValue}\r
        aria-labelledby={id}\r
        placeholder="Выберите команду"\r
      />\r
      <p role="status">Сохранённый ключ: {value ?? 'нет'}</p>\r
    </div>\r
  );\r
}\r
`,J=[{id:`dev`,label:`Разработка`,children:[{id:`front`,label:`Frontend`},{id:`back`,label:`Backend`}]},{id:`design`,label:`Дизайн`}],se={team:e=>e===null?`Выберите команду`:void 0};function Y(){let[e,t]=(0,C.useState)(``),n=o({initialValues:{team:null},validators:se}),r=n.field(`team`);return(0,k.jsxs)(a,{form:n,onFinish:e=>t(e.team??``),onReset:()=>t(``),children:[(0,k.jsx)(b,{label:`Команда`,required:!0,error:r.error,children:e=>(0,k.jsx)(I,{...e,records:J,getKey:e=>e.id,getChildren:e=>e.children,getLabel:e=>e.label,defaultExpandedKeys:[`dev`],name:`team`,required:!0,showSearch:!0,value:r.value,onValueChange:r.setValue,onBlur:r.onBlur,placeholder:`Выберите команду`})}),(0,k.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,k.jsx)(g,{type:`submit`,children:`Сохранить`}),(0,k.jsx)(g,{type:`reset`,variant:`secondary`,children:`Сбросить`})]}),e&&(0,k.jsxs)(`p`,{role:`status`,children:[`Сохранённый ключ команды: `,e]})]})}var ce=`import { useState } from 'react';\r
import { useForm } from '@dreadnought/react/logic';\r
import { Button, Form, FormField, TreeSelect } from '@dreadnought/ui/react';\r
\r
type Team = { id: string; label: string; children?: readonly Team[] };\r
const records: readonly Team[] = [\r
  {\r
    id: 'dev',\r
    label: 'Разработка',\r
    children: [\r
      { id: 'front', label: 'Frontend' },\r
      { id: 'back', label: 'Backend' },\r
    ],\r
  },\r
  { id: 'design', label: 'Дизайн' },\r
];\r
\r
const validators = {\r
  team: (value: string | null) => (value === null ? 'Выберите команду' : undefined),\r
};\r
\r
export function TreeSelectFormDemo() {\r
  const [saved, setSaved] = useState('');\r
  const form = useForm<{ team: string | null }>({ initialValues: { team: null }, validators });\r
  const team = form.field('team');\r
  return (\r
    <Form\r
      form={form}\r
      onFinish={(values) => setSaved(values.team ?? '')}\r
      onReset={() => setSaved('')}\r
    >\r
      <FormField label="Команда" required error={team.error}>\r
        {(props) => (\r
          <TreeSelect<Team, string>\r
            {...props}\r
            records={records}\r
            getKey={(team) => team.id}\r
            getChildren={(team) => team.children}\r
            getLabel={(team) => team.label}\r
            defaultExpandedKeys={['dev']}\r
            name="team"\r
            required\r
            showSearch\r
            value={team.value}\r
            onValueChange={team.setValue}\r
            onBlur={team.onBlur}\r
            placeholder="Выберите команду"\r
          />\r
        )}\r
      </FormField>\r
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
        <Button type="submit">Сохранить</Button>\r
        <Button type="reset" variant="secondary">\r
          Сбросить\r
        </Button>\r
      </div>\r
      {saved && <p role="status">Сохранённый ключ команды: {saved}</p>}\r
    </Form>\r
  );\r
}\r
`,X=n(`treeselect`),Z={...X,title:`TreeSelect`,usage:`Для выбора команды, папки или другого элемента иерархии в форме. Для плоского списка используйте Select, для постоянно видимого дерева — Tree.`,primaryProps:[`records`,`getKey`,`getLabel`,`getChildren`,`value`,`onValueChange`,`multiple`,`showSearch`],description:`Поле выбора одного или нескольких элементов из дерева.`,adapterDescription:`Поле, дерево, клавиатура и связь с формой без оформления.`,logicDescription:`useTreeSelect хранит выбор. getTreeSearchRows строит видимую часть; getTreeCheckState считает отметки на полном дереве.`,apiRows:X.apiRows.map(e=>e[0]===`value`||e[0]===`defaultValue`?[e[0],`Key | null / readonly Key[]`,e[2],`Ключ; при multiple — массив`]:e[0]===`showSearch`?[e[0],`boolean | SearchOptions`,`false`,`Поиск по подписи узла`]:e[0]===`onValueChange`?[e[0],`(Key | null) / (Key[]) → void`,`—`,`Изменение выбора`]:e),apiGroups:[{title:`SearchOptions`,rows:[[`searchValue`,`string`,`—`,`Управляемый текст поиска`],[`defaultSearchValue`,`string`,`''`,`Начальный текст поиска`],[`onSearch`,`(text: string) → void`,`—`,`Изменение текста`],[`filterNode`,`(text, record) → boolean`,`—`,`Своя проверка совпадения`]]}],examples:[{id:`single`,title:`Одна команда из дерева`,description:`Откройте дерево и выберите Frontend: поле покажет название, а результат ниже — Frontend (front). Родитель «Разработка» тоже доступен для выбора. Крестик очищает значение до null. getKey, getChildren и getLabel связывают структуру ваших данных с деревом.`,demo:(0,k.jsx)(R,{}),code:z},{id:`linked`,title:`Связанные отметки: выбор всей ветки`,description:`Отметьте «Разработка»: выберутся также Frontend и Backend. В поле останется один тег родителя, но value содержит все три ключа: dev, front, back. Введите front в поиск и повторите выбор родителя: скрытый Backend тоже входит в выбор. Удаление тега снимает отметки всей ветки.`,demo:(0,k.jsx)(ee,{}),code:V},{id:`strict`,title:`Независимые отметки`,description:`Сравните с предыдущим примером: multiple вместе с checkStrictly выбирает только нажатый узел. Отметьте «Разработка»: value будет ["dev"], а Frontend и Backend останутся неотмеченными. Их можно выбрать отдельно.`,demo:(0,k.jsx)(te,{}),code:ne},{id:`search`,title:`Поиск не равен выбору`,description:`Введите front: останется Frontend и его родитель «Разработка». Текст поиска отображается отдельно и сам по себе не выбирает команду. Нажмите Frontend, чтобы получить ключ front. Поиск missing покажет пустой результат, но не удалит уже выбранную команду.`,demo:(0,k.jsx)(re,{}),code:ie},{id:`states`,title:`Ограничения поля и узлов`,description:`disabled отключает поле, readOnly оставляет сохранённый выбор без возможности его изменить. В третьем поле само дерево открывается, но getDisabled запрещает каждый узел. Эти ограничения не очищают ранее выбранное значение.`,demo:(0,k.jsx)(ae,{}),code:G},{id:`unknown`,title:`Сохранённый ключ вне текущего дерева`,description:`Изначально выбран archived, которого нет в records. TreeSelect сохраняет его и показывает сам ключ вместо отсутствующего названия. Выберите другую команду, чтобы заменить значение, или очистите его крестиком. Здесь нет подгрузки данных с сервера.`,demo:(0,k.jsx)(q,{}),code:oe},{id:`form`,title:`Обязательная команда в Form`,description:`Попробуйте сохранить пустое поле или только текст поиска: появится «Выберите команду». Выберите узел и нажмите «Сохранить» — ниже появится его ключ, без запроса к серверу. «Сбросить» очистит выбор, поиск и результат. Обязательность проверяет валидатор useForm.`,demo:(0,k.jsx)(Y,{}),code:ce}],notes:[(0,k.jsx)(k.Fragment,{children:`В связанном режиме значение содержит все отмеченные ключи, включая родителей; теги показывают верхние узлы.`}),(0,k.jsx)(k.Fragment,{children:`Поиск не меняет выбор: отметка родителя действует и на скрытых детей.`}),(0,k.jsx)(k.Fragment,{children:`Неизвестные ключи сохраняются.`}),(0,k.jsx)(k.Fragment,{children:`Native FormData передаёт ключи строками, Form сохраняет их типы.`}),(0,k.jsx)(k.Fragment,{children:`Required в Form задаётся валидатором модели.`}),(0,k.jsx)(k.Fragment,{children:`Нет async-загрузки, виртуализации и ограничения числа тегов.`})]};function Q(){return(0,k.jsx)(r,{component:`treeselect`,doc:Z})}export{Q as TreeSelectPage,Z as treeSelectDoc};