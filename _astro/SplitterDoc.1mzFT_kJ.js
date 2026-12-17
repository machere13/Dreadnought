import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";function a(e,t){let{available:n,minSize:r=0,maxSize:i,minSecondarySize:a=0}=t;if(![e,n,r,i??n,a].every(Number.isFinite))throw TypeError(`Resize size and bounds must be finite.`);if(n<0||r<0||a<0||i!==void 0&&i<r)throw RangeError(`Resize bounds must be nonnegative and maxSize >= minSize.`);let o=Math.max(0,Math.min(i??n,n-a)),s=Math.min(r,o);return{size:Math.max(s,Math.min(o,e)),min:s,max:o}}function o(e,t){return n=>{t&&(t.current=n);let r=typeof e==`function`?e(n):void 0;if(e&&typeof e!=`function`&&(e.current=n),n)return()=>{t?.current===n&&(t.current=null),typeof r==`function`?r():typeof e==`function`?e(null):e?.current===n&&(e.current=null)}}}var s=e(t(),1);function c(e,t,n){let[r,i]=(0,s.useState)(null),a=(0,s.useRef)(null);return(0,s.useLayoutEffect)(()=>{let r=e.current,o=t.current;if(a.current?.root===r&&a.current.separator===o&&a.current.horizontal===n)return;a.current?.dispose(),a.current=null;let s=r?.ownerDocument.defaultView;if(!r||!o||!s)return;let c=()=>{let e=n?r.clientWidth:r.clientHeight;if(e<=0)return;let t=s.getComputedStyle(r),a=(n?[t.paddingLeft,t.paddingRight]:[t.paddingTop,t.paddingBottom]).reduce((e,t)=>e+(parseFloat(t)||0),0),c=Math.max(0,e-a-(n?o.offsetWidth:o.offsetHeight));i(e=>e===c?e:c)};c();let l=s.ResizeObserver?new s.ResizeObserver(c):void 0;l?.observe(r),l?.observe(o),s.addEventListener(`resize`,c),a.current={root:r,separator:o,horizontal:n,dispose:()=>{l?.disconnect(),s.removeEventListener(`resize`,c)}}}),(0,s.useLayoutEffect)(()=>()=>{a.current?.dispose(),a.current=null},[]),r}function l(e){let{size:t,defaultSize:n=240,minSize:r=80,minSecondarySize:i=80,maxSize:o,step:l=10,orientation:u=`horizontal`,dir:d,disabled:f=!1}=e;if(!Number.isFinite(l)||l<=0)throw RangeError(`Splitter step must be positive and finite.`);let p=(0,s.useId)(),m=(0,s.useRef)(null),h=(0,s.useRef)(null),[g,_]=(0,s.useState)(n),[v,y]=(0,s.useState)(!1),b=u===`horizontal`,x=c(m,h,b),S=t??g,C=x??(o??Math.max(r,S))+i,w=a(S,{available:C,minSize:r,maxSize:o,minSecondarySize:i}),T=(0,s.useRef)({options:e,requested:S,...w}),E=(0,s.useRef)(null),D=(0,s.useRef)(null);(0,s.useLayoutEffect)(()=>{T.current={options:e,requested:S,...w}});function O(){return T.current.options.dir??m.current?.ownerDocument.defaultView?.getComputedStyle(m.current).direction??`ltr`}function k(e){let t=T.current,n=Math.max(t.min,Math.min(t.max,e));return n!==t.requested&&(t.options.size===void 0&&(t.requested=n,t.size=n,_(n)),t.options.onSizeChange?.(n)),n}function A(){let e=E.current;return E.current=null,e?.node.hasPointerCapture?.(e.id)&&e.node.releasePointerCapture(e.id),e}function j(e,t=!0){let n=A();if(!n)return;t&&(D.current={doc:n.node.ownerDocument,previous:n.node.ownerDocument.activeElement}),y(!1);let r=e?k(n.origin):n.last;T.current.options.onResizeEnd?.(r,e?`cancel`:`commit`)}(0,s.useLayoutEffect)(()=>{S!==w.size&&k(w.size)},[S,w.min,w.max]),(0,s.useLayoutEffect)(()=>{let e=E.current;e&&(f||!e.node.isConnected||b!==e.horizontal||O()!==e.direction||C!==e.capacity||w.min!==e.min||w.max!==e.max)&&j(!0);let t=D.current;D.current=null,!f&&t&&(t.doc.activeElement===t.previous||t.doc.activeElement===t.doc.body)&&h.current?.focus({preventScroll:!0})}),(0,s.useLayoutEffect)(()=>()=>{A(),D.current=null},[]);function M(e){if(e.defaultPrevented||f||w.min===w.max||e.button!==0||e.isPrimary===!1||E.current)return;let t=b?e.clientX:e.clientY;if(!Number.isFinite(t))return;e.preventDefault();let n={id:e.pointerId,origin:T.current.size,last:T.current.size,point:t,node:e.currentTarget,horizontal:b,direction:O(),min:w.min,max:w.max,capacity:C};E.current=n,y(!0),e.currentTarget.focus({preventScroll:!0}),E.current===n&&e.currentTarget.setPointerCapture?.(e.pointerId)}function N(e){let t=E.current;if(!t||e.pointerId!==t.id||e.defaultPrevented)return;let n=t.horizontal?e.clientX:e.clientY;if(!Number.isFinite(n))return;let r=t.horizontal&&t.direction===`rtl`?-1:1,i=Math.max(T.current.min,Math.min(T.current.max,t.origin+(n-t.point)*r));i!==t.last&&(t.last=i,k(i))}function P(e){if(e.defaultPrevented||e.nativeEvent.isComposing||f||e.ctrlKey||e.metaKey||e.altKey||e.target!==e.currentTarget)return;if(E.current){(e.key===`Escape`||e.key===`Tab`)&&(e.key===`Escape`&&e.preventDefault(),j(!0,e.key!==`Tab`));return}let t=b?`ArrowLeft`:`ArrowUp`,n=b?`ArrowRight`:`ArrowDown`,r;if(e.key===`Home`)r=w.min;else if(e.key===`End`)r=w.max;else if(e.key===t||e.key===n){let n=b&&O()===`rtl`?-1:1;r=T.current.size+(e.key===t?-l:l)*n}else return;e.preventDefault(),r=Math.max(w.min,Math.min(w.max,r)),r!==T.current.size&&(k(r),T.current.options.onResizeEnd?.(r,`commit`))}return{id:p,root:m,separator:h,bounds:w,resizing:v,dir:d,horizontal:b,orientation:u,disabled:f,drag:E,finish:j,keydown:P,down:M,move:N}}function u(e={}){let{id:t,root:n,separator:r,bounds:i,resizing:a,dir:s,horizontal:c,orientation:u,disabled:d,drag:f,finish:p,keydown:m,down:h,move:g}=l(e);function _(e={}){return{...e,ref:o(e.ref,n),dir:s??e.dir,"data-ui":`splitter`,"data-orientation":u,"data-resizing":a?``:void 0,style:{...e.style,display:`flex`,flexDirection:c?`row`:`column`,gap:0,minWidth:0,minHeight:0}}}function v(e={}){return{...e,id:`${t}-primary`,ref:o(e.ref),style:{overflow:`auto`,...e.style,flex:`0 0 ${i.size}px`,boxSizing:`border-box`,minWidth:0,minHeight:0}}}function y(e={}){return{...e,ref:o(e.ref),style:{overflow:`auto`,...e.style,flex:`1 1 0`,boxSizing:`border-box`,minWidth:0,minHeight:0}}}function b(e={}){return{...e,ref:o(e.ref,r),role:`separator`,tabIndex:d||i.min===i.max?-1:e.tabIndex??0,"aria-label":e[`aria-label`]??(e[`aria-labelledby`]?void 0:`Изменить размер панели`),"aria-controls":`${t}-primary`,"aria-orientation":c?`vertical`:`horizontal`,"aria-valuenow":i.size,"aria-valuemin":i.min,"aria-valuemax":i.max,"aria-disabled":d||i.min===i.max||void 0,style:{flex:`0 0 auto`,minWidth:c?8:0,minHeight:c?0:8,cursor:d||i.min===i.max?`default`:c?`col-resize`:`row-resize`,...e.style,touchAction:`none`},onKeyDown:t=>{e.onKeyDown?.(t),m(t)},onPointerDown:t=>{e.onPointerDown?.(t),h(t)},onPointerMove:t=>{e.onPointerMove?.(t),g(t)},onPointerUp:t=>{e.onPointerUp?.(t),t.pointerId===f.current?.id&&(t.defaultPrevented?p(!0):(g(t),p(!1)))},onPointerCancel:t=>{e.onPointerCancel?.(t),t.pointerId===f.current?.id&&p(!0)},onLostPointerCapture:t=>{e.onLostPointerCapture?.(t),t.pointerId===f.current?.id&&p(!0)},onBlur:t=>{e.onBlur?.(t),t.defaultPrevented||p(!0,!1)}}}return{...i,resizing:a,cancel:()=>p(!0),getRootProps:_,getPrimaryProps:v,getSecondaryProps:y,getSeparatorProps:b}}var d=i();function f({primary:e,secondary:t,slotProps:n={},size:r,defaultSize:i,minSize:a,maxSize:o,minSecondarySize:s,step:c,orientation:l,dir:f,disabled:p,onSizeChange:m,onResizeEnd:h,...g}){let _=u({size:r,defaultSize:i,minSize:a,maxSize:o,minSecondarySize:s,step:c,orientation:l,dir:f,disabled:p,onSizeChange:m,onResizeEnd:h});return(0,d.jsxs)(`div`,{..._.getRootProps(g),children:[(0,d.jsx)(`div`,{..._.getPrimaryProps(n.primary),children:e}),(0,d.jsx)(`div`,{..._.getSeparatorProps(n.separator)}),(0,d.jsx)(`div`,{..._.getSecondaryProps(n.secondary),children:t})]})}var p={root:`_root_guzr5_3`,panel:`_panel_guzr5_17`,separator:`_separator_guzr5_23`};function m({className:e,slotProps:t={},...n}){let r=(...e)=>e.filter(Boolean).join(` `);return(0,d.jsx)(f,{...n,className:r(p.root,e),slotProps:{primary:{...t.primary,className:r(p.panel,t.primary?.className)},secondary:{...t.secondary,className:r(p.panel,t.secondary?.className)},separator:{...t.separator,className:r(p.separator,t.separator?.className)}}})}function h(){return(0,d.jsx)(m,{style:{height:200},slotProps:{primary:{style:{padding:8}},secondary:{style:{padding:8}}},defaultSize:104,minSize:72,minSecondarySize:88,maxSize:360,primary:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`strong`,{children:`Папки`}),(0,d.jsx)(`p`,{children:`Планы`}),(0,d.jsx)(`p`,{children:`Архив`})]}),secondary:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`strong`,{children:`Планы`}),(0,d.jsx)(`p`,{children:`План на май`}),(0,d.jsx)(`p`,{children:`План на июнь`})]})})}var g=`import { Splitter } from '@dreadnought/ui/react';\r
\r
export function SplitterDemo() {\r
  return (\r
    <Splitter\r
      style={{ height: 200 }}\r
      slotProps={{\r
        primary: { style: { padding: 8 } },\r
        secondary: { style: { padding: 8 } },\r
      }}\r
      defaultSize={104}\r
      minSize={72}\r
      minSecondarySize={88}\r
      maxSize={360}\r
      primary={\r
        <>\r
          <strong>Папки</strong>\r
          <p>Планы</p>\r
          <p>Архив</p>\r
        </>\r
      }\r
      secondary={\r
        <>\r
          <strong>Планы</strong>\r
          <p>План на май</p>\r
          <p>План на июнь</p>\r
        </>\r
      }\r
    />\r
  );\r
}\r
`;function _(){let[e,t]=(0,s.useState)(140);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(`p`,{children:[`Высота редактора: `,Math.round(e),` px`]}),(0,d.jsx)(m,{orientation:`vertical`,style:{height:360},size:e,onSizeChange:t,minSize:100,minSecondarySize:100,primary:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`h3`,{children:`Редактор`}),(0,d.jsx)(`p`,{children:`Исходный документ.`})]}),secondary:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`h3`,{children:`Предпросмотр`}),(0,d.jsx)(`p`,{children:`Результат под редактором.`})]})})]})}var v=`import { useState } from 'react';\r
import { Splitter } from '@dreadnought/ui/react';\r
\r
export function SplitterVerticalDemo() {\r
  const [size, setSize] = useState(140);\r
  return (\r
    <>\r
      <p>Высота редактора: {Math.round(size)} px</p>\r
      <Splitter\r
        orientation="vertical"\r
        style={{ height: 360 }}\r
        size={size}\r
        onSizeChange={setSize}\r
        minSize={100}\r
        minSecondarySize={100}\r
        primary={\r
          <>\r
            <h3>Редактор</h3>\r
            <p>Исходный документ.</p>\r
          </>\r
        }\r
        secondary={\r
          <>\r
            <h3>Предпросмотр</h3>\r
            <p>Результат под редактором.</p>\r
          </>\r
        }\r
      />\r
    </>\r
  );\r
}\r
`;function y(){let e=u({defaultSize:104,minSize:72,minSecondarySize:88});return(0,d.jsxs)(`div`,{...e.getRootProps({style:{height:200}}),children:[(0,d.jsx)(`section`,{...e.getPrimaryProps({style:{padding:8}}),children:`Меню`}),(0,d.jsx)(`div`,{...e.getSeparatorProps({"aria-label":`Ширина навигации`,style:{background:`#666`}})}),(0,d.jsx)(`article`,{...e.getSecondaryProps({style:{padding:8}}),children:`Текст статьи`})]})}var b=`import { useSplitter } from '@dreadnought/react/logic';\r
\r
export function SplitterCompositionDemo() {\r
  const splitter = useSplitter({ defaultSize: 104, minSize: 72, minSecondarySize: 88 });\r
  return (\r
    <div {...splitter.getRootProps({ style: { height: 200 } })}>\r
      <section {...splitter.getPrimaryProps({ style: { padding: 8 } })}>Меню</section>\r
      <div\r
        {...splitter.getSeparatorProps({\r
          'aria-label': 'Ширина навигации',\r
          style: { background: '#666' },\r
        })}\r
      />\r
      <article {...splitter.getSecondaryProps({ style: { padding: 8 } })}>\r
        Текст статьи\r
      </article>\r
    </div>\r
  );\r
}\r
`,x={...n(`splitter`),title:`Splitter`,description:`Две панели с изменяемой границей.`,adapterDescription:`SplitterAdapter выводит две панели и разделитель между ними. Хук useSplitter обрабатывает перетаскивание и нажатия клавиш с учётом ограничений размера. Через slotProps можно задать классы и атрибуты каждой панели и разделителя.`,usage:`Для редактора с предпросмотром или навигации рядом с документом. Обычный каркас страницы собирайте через Layout.`,primaryProps:[`primary`,`secondary`,`orientation`,`size`,`onSizeChange`,`minSize`,`maxSize`,`minSecondarySize`],notes:[(0,d.jsx)(d.Fragment,{children:`Размеры заданы в пикселях. Стрелки меняют размер на step, Home и End выбирают границы; Escape отменяет перетаскивание.`}),(0,d.jsx)(d.Fragment,{children:`При нехватке места сначала сохраняется минимум второй панели. Высоту вертикального контейнера задайте явно.`})],examples:[{id:`splitter-basic`,title:`Панели рядом`,description:`Потяните границу между папками и файлами или выберите её клавишей Tab и нажимайте стрелки. Ширина первой панели от 72 до 360 px, второй остаётся минимум 88 px.`,demo:(0,d.jsx)(h,{}),code:g},{id:`splitter-vertical`,title:`Редактор и предпросмотр`,description:`Управляемая высота первой панели. onSizeChange обновляет size; размер отображается над примером.`,demo:(0,d.jsx)(_,{}),code:v},{id:`splitter-composition`,title:`Собственная разметка`,description:`useSplitter сохраняет измерение, ограничения, отмену и доступность. Четыре getter подключены к своим элементам.`,demo:(0,d.jsx)(y,{}),code:b}]};function S(){return(0,d.jsx)(r,{component:`splitter`,doc:x})}export{S as SplitterPage,x as splitterDoc};