import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.DY2cLGcz.js";import{l as i,p as a}from"./Documentation.module.Be7j6Vj6.js";import{t as o}from"./jsx-runtime.BzgyUtJl.js";import{i as s}from"./menuPresentation.m9t7rN1X.js";import{n as c,t as l}from"./tooltipPresentation.CWC5EEdg.js";import{n as u,r as d,t as f}from"./Button.COqypZuO.js";import{a as p,i as m}from"./Table.CblKc_qk.js";import{t as h}from"./attachRef.DRks0zaF.js";import{n as g,t as _}from"./markPresentation.BkllJqpM.js";import{t as v}from"./chartNativeProps.D9OhZKAN.js";import{n as y,t as b}from"./useChartPage.B9VaXzqP.js";function x(e,t,n){let r=e.map(()=>null),i=e.flatMap((e,t)=>e>0?[t]:[]);function a(t,n,o){if(t===n)return;if(n-t===1){r[i[t]]=o;return}let s=Math.floor((t+n)/2),c=0,l=0;for(let n=t;n<s;n++)c+=e[i[n]];for(let t=s;t<n;t++)l+=e[i[t]];let u=c/(c+l);if(o.width>=o.height){let e=o.width*u;a(t,s,{...o,width:e}),a(s,n,{...o,x:o.x+e,width:o.width-e})}else{let e=o.height*u;a(t,s,{...o,height:e}),a(s,n,{...o,y:o.y+e,height:o.height-e})}}return a(0,i.length,{x:0,y:0,width:t,height:n}),r}var S=({id:e,label:t,value:n,group:r,categoryIndex:i})=>({id:e,label:t,value:n,group:r,categoryIndex:i});function C({data:e,rootId:t,width:n=100,height:r=60}){if(![n,r].every(e=>Number.isFinite(e)&&e>0))throw RangeError(`Treemap dimensions must be finite and positive`);let i=new Map;function a(e,t,n,r){if(t>64)throw RangeError(`Treemap supports at most 64 nested levels`);if(!e||typeof e.id!=`string`||!e.id.trim()||typeof e.label!=`string`||!e.label.trim())throw TypeError(`Treemap nodes require nonempty id and label`);if(i.has(e.id))throw RangeError(`Treemap IDs must be unique; cycles are not allowed`);let o=`children`in e;if(o?!Array.isArray(e.children)||`value`in e:!Number.isFinite(e.value)||e.value<0)throw TypeError(`Treemap nodes require either children or a finite nonnegative value`);let s={id:e.id,label:e.label,value:o?0:e.value,group:o,categoryIndex:n,parent:r,children:[]};if(i.set(s.id,s),o){s.children=Array.from(e.children,(e,r)=>a(e,t+1,t===0?r:n,s.id));for(let e of s.children)if(s.value+=e.value,!Number.isFinite(s.value))throw RangeError(`Treemap total must be finite`)}return s}let o=a(e,0,-1);if(!o.group)throw TypeError(`Treemap data must be a root group`);let s=i.get(t??o.id);if(!s?.group)throw RangeError(`Treemap rootId must identify an existing group`);let c=[];for(let e=s;e;e=i.get(e.parent))c.unshift(S(e));let l=x(s.children.map(e=>e.value),n,r);return{root:S(s),path:c,width:n,height:r,total:o.value,items:s.children.map((e,t)=>{let n=l[t],r=n?x(e.children.map(e=>e.value),n.width,n.height):[];return{...S(e),rect:n,share:s.value>0?e.value/s.value:null,totalShare:o.value>0?e.value/o.value:null,children:e.children.map((e,t)=>({...S(e),rect:r[t]??null}))}})}}var w=e(t(),1),T=(0,w.createContext)(null);function E(){let e=(0,w.useContext)(T);if(!e)throw Error(`Treemap parts must be rendered inside Treemap`);return e}function D(){return E()}var O=o();function k(e,t,n){return{position:`absolute`,left:`${e.x/t*100}%`,top:`${e.y/n*100}%`,width:`${e.width/t*100}%`,height:`${e.height/n*100}%`}}function A({renderContent:e,item:t,width:n,height:r,tabIndex:i,formatValue:a,slotProps:o,elements:s,tooltip:l,activate:u,focus:f,navigate:p,drill:m}){let g=v(o.tile?.(t),[`hidden`,`aria-hidden`,`aria-labelledby`]),_=t.rect;return(0,O.jsx)(c,{...l,children:o=>{let c={...g,...o,tabIndex:i,"aria-label":`${t.label}: ${a(t.value)}`,style:{...g.style,...k(_,n,r)},onClick:e=>{g.onClick?.(e),!e.defaultPrevented&&(e.currentTarget.focus(),t.group&&m())},onPointerEnter:e=>{g.onPointerEnter?.(e),e.defaultPrevented||(u(),o.onPointerEnter?.(e))},onPointerLeave:e=>{g.onPointerLeave?.(e),e.defaultPrevented||o.onPointerLeave?.(e)},onFocus:e=>{g.onFocus?.(e),!e.defaultPrevented&&(u(),f(),e.currentTarget.scrollIntoView?.({block:`nearest`,inline:`nearest`}),o.onFocus?.(e))},onBlur:e=>{g.onBlur?.(e),e.defaultPrevented||o.onBlur?.(e)},onKeyDown:e=>{g.onKeyDown?.(e),!(e.defaultPrevented||e.nativeEvent.isComposing)&&(o.onKeyDown?.(e),!e.defaultPrevented&&p(e.key)&&e.preventDefault())}},l=e=>{if(o.ref(e),e)return s.current.set(t.id,e),h(e,g.ref,()=>{o.ref(null),s.current.delete(t.id)})},v=(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`span`,{"data-ui":`treemap-tile-label`,children:[t.label,(0,O.jsx)(`span`,{children:a(t.value)})]}),t.group&&(0,O.jsx)(`span`,{"data-ui":`treemap-preview`,"aria-hidden":`true`,children:t.children.filter(e=>e.rect).map(e=>(0,O.jsx)(`span`,{style:k(e.rect,_.width,_.height),children:(0,O.jsx)(`span`,{children:e.label})},e.id))})]});return t.group?(0,O.jsx)(d,{...c,ref:l,type:`button`,"data-ui":`treemap-tile`,"data-group":`true`,children:e?(0,O.jsx)(`span`,{"aria-hidden":`true`,style:{display:`contents`,pointerEvents:`none`},children:e(v)}):v}):(0,O.jsx)(`span`,{...c,ref:l,role:`img`,"data-ui":`treemap-tile`,children:e?(0,O.jsx)(`span`,{"aria-hidden":`true`,style:{display:`contents`,pointerEvents:`none`},children:e(v)}):v})}})}var j={breadcrumb:`Путь в Treemap`,value:`Значение`,share:`Доля в группе`,totalShare:`Доля от всего`,name:`Название`,empty:`Нет положительных значений`},M=[`value`,`share`,`totalShare`];function N(e,t){return M.map(n=>{let r=e[n];return r===null?`—`:n===`value`?t.formatValue(r):t.formatPercent(r)})}function ee({item:e,...t}){return(0,O.jsxs)(`div`,{"data-ui":`treemap-tooltip-content`,children:[(0,O.jsxs)(`span`,{children:[(0,O.jsx)(g,{...v(t.slotProps.tooltipMark),shape:`circle`}),e.label]}),(0,O.jsx)(`p`,{children:[...t.layout.path.map(e=>e.label),e.label].join(` / `)}),(0,O.jsx)(`table`,{...v(t.slotProps.tooltipTable,[`role`,`hidden`,`aria-hidden`]),children:(0,O.jsx)(`tbody`,{children:N(e,t).map((e,n)=>(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`th`,{scope:`row`,children:t.labels[M[n]]}),(0,O.jsx)(`td`,{children:e})]},M[n]))})})]})}function P({label:e,rows:t,navigate:n,...r}){let i=v(r.slotProps.navigationButton);return(0,O.jsx)(O.Fragment,{children:(0,O.jsx)(`div`,{...v(r.slotProps.tableContainer),onFocusCapture:e=>{r.slotProps.tableContainer?.onFocusCapture?.(e),e.defaultPrevented||e.target.scrollIntoView?.({block:`nearest`,inline:`nearest`})},children:(0,O.jsxs)(p,{...v(r.slotProps.table,[`role`,`hidden`,`aria-hidden`]),"data-ui":`treemap-table`,children:[(0,O.jsxs)(`caption`,{children:[e,`: `,r.layout.root.label]}),(0,O.jsx)(p.Head,{children:(0,O.jsxs)(p.Row,{children:[(0,O.jsx)(p.HeaderCell,{scope:`col`,children:r.labels.name}),M.map(e=>(0,O.jsx)(p.HeaderCell,{scope:`col`,children:r.labels[e]},e))]})}),(0,O.jsx)(p.Body,{children:t.map(e=>(0,O.jsxs)(p.Row,{children:[(0,O.jsx)(p.HeaderCell,{scope:`row`,children:e.group?(0,O.jsx)(d,{...i,type:`button`,onClick:t=>{i.onClick?.(t),t.defaultPrevented||n(e.id)},children:e.label}):e.label}),N(e,r).map((e,t)=>(0,O.jsx)(p.Cell,{children:e},M[t]))]},e.id))})]})})})}function te({elements:e,navigate:t,children:n,tooltipContent:r,...i}){let{layout:a,slotProps:o}=i,[c,l]=(0,w.useState)(),[u,d]=(0,w.useState)(null),f=(0,w.useRef)(void 0),p=a.items.filter(e=>e.rect&&e.rect.width>0&&e.rect.height>0),m=p.map(e=>({value:e.id})),h=m.some(e=>e.value===c)?c:m[0]?.value;return(0,O.jsx)(`div`,{...v(o.plot),"data-ui":`treemap-plot`,style:{...o.plot?.style,position:`relative`,width:`100%`,aspectRatio:`${a.width} / ${a.height}`},children:p.map(c=>{let p={item:c,layout:a,labels:i.labels,formatValue:i.formatValue,formatPercent:i.formatPercent,active:u===c.id},g=(0,O.jsx)(ee,{item:c,...i}),_=r?r({...p,defaultContent:g}):g,y=_!=null&&_!==!1;return(0,O.jsx)(A,{item:c,renderContent:n&&(e=>n({...p,active:p.active&&y,defaultContent:e})),...i,width:a.width,height:a.height,tabIndex:c.id===h?0:-1,elements:e,activate:()=>{f.current=c.id},focus:()=>l(c.id),drill:()=>t(c.id),navigate:t=>{let n=s(m,c.id,t,{orientation:t===`ArrowLeft`||t===`ArrowRight`?`horizontal`:`vertical`,loop:!1});return n!==void 0&&(e.current.get(n)?.focus(),!0)},tooltip:{...v(o.tooltip?.(c),[`ref`]),content:_,open:u===c.id&&y,onOpenChange:e=>{e&&f.current!==c.id||d(t=>e?c.id:t===c.id?null:t)}}},c.id)})})}function F(){let{layout:e,labels:t,slotProps:n,navigate:r}=E(),i=v(n.navigationButton);return(0,O.jsx)(a,{...v(n.breadcrumb),"aria-label":t.breadcrumb,slotClassNames:n.breadcrumbClassNames,items:e.path.map((t,n)=>({label:n===e.path.length-1?t.label:(0,O.jsx)(d,{...i,type:`button`,onClick:e=>{i.onClick?.(e),e.defaultPrevented||r(t.id)},children:t.label})}))})}function I(){let{layout:e,formatValue:t,location:n}=E();return(0,O.jsxs)(`p`,{ref:n,tabIndex:-1,"data-ui":`treemap-location`,"aria-live":`polite`,children:[e.root.label,`: `,t(e.root.value)]})}function L(e){let t=E();return t.layout.root.value===0?null:(0,O.jsx)(te,{...t,...e},t.plotKey)}function R(){let{page:e,...t}=E();return(0,O.jsx)(P,{...t,rows:e.rows})}function z(){let{page:e,slotProps:t}=E();return(0,O.jsx)(b,{...e,slotProps:t})}function B(){let{layout:e,labels:t}=E();return e.root.value===0?(0,O.jsx)(`p`,{children:t.empty}):null}var V=e=>`${Number((e*100).toFixed(1))}%`;function H({data:e,label:t,description:n,onRootChange:r,formatValue:i=String,formatPercent:a=V,pageSize:o=20,labels:s={},slotProps:c={},children:l,...u}){let[d,f]=(0,w.useState)({data:e,rootId:e.id,revision:0}),p=d.data===e?d:{data:e,rootId:e.id,revision:d.revision+1};p!==d&&f(p);let m=(0,w.useMemo)(()=>C({data:e,rootId:p.rootId}),[e,p.rootId]),g={...j,...s};if([t,...Object.values(g)].some(e=>typeof e!=`string`||!e.trim()))throw TypeError(`Treemap labels must be nonempty strings`);if(typeof i!=`function`||typeof a!=`function`)throw TypeError(`Treemap formatters must be functions`);if(n!==void 0&&typeof n!=`string`)throw TypeError(`Treemap description must be a string`);let _=y(m.items,o),b=(0,w.useId)(),x=(0,w.useRef)(null),S=(0,w.useRef)(new Map),E=(0,w.useRef)(null),D=(0,w.useRef)(null);(0,w.useEffect)(()=>{if(D.current?.rootId!==m.root.id)return;let e=D.current.itemId;((e?S.current.get(e):S.current.values().next().value)??E.current??x.current)?.focus(),D.current=null},[m]);function k(t){if(t===m.root.id||!m.path.some(e=>e.id===t)&&!m.items.some(e=>e.group&&e.id===t))return;let n=m.path.findIndex(e=>e.id===t);D.current={rootId:t,itemId:n>=0?m.path[n+1]?.id:void 0},f({data:e,rootId:t,revision:p.revision}),r?.(t)}let A={layout:m,labels:g,formatValue:i,formatPercent:a,slotProps:c,label:t,page:_,navigate:k,elements:S,location:E,plotKey:`${p.revision}:${m.root.id}`},M=v(u,[`role`]);return(0,O.jsxs)(`figure`,{...M,tabIndex:M.tabIndex??-1,ref:e=>{if(x.current=e,e)return h(e,M.ref,()=>{x.current=null})},"data-ui":`treemap`,"aria-labelledby":`${b}-label`,"aria-describedby":n===void 0?void 0:`${b}-description`,children:[(0,O.jsx)(`figcaption`,{id:`${b}-label`,children:t}),n!==void 0&&(0,O.jsx)(`p`,{id:`${b}-description`,children:n}),(0,O.jsx)(T.Provider,{value:A,children:l===void 0?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(F,{}),(0,O.jsx)(I,{}),(0,O.jsx)(B,{}),(0,O.jsx)(L,{}),(0,O.jsx)(R,{}),(0,O.jsx)(z,{})]}):l})]})}var U=Object.assign(H,{Plot:L,Breadcrumb:F,Location:I,Table:R,Pagination:z,Empty:B}),W={root:`_root_1p51p_3`,plot:`_plot_1p51p_33`,tile:`_tile_1p51p_41`,navigationButton:`_navigationButton_1p51p_199`,tooltip:`_tooltip_1p51p_215`,tooltipTable:`_tooltipTable_1p51p_247`,mark:`_mark_1p51p_271`,tableContainer:`_tableContainer_1p51p_277`,table:`_table_1p51p_277`,pagination:`_pagination_1p51p_321`,pageInput:`_pageInput_1p51p_333`},G=(...e)=>e.filter(Boolean).join(` `),K=e=>({"--dreadnought-treemap-active":`var(--dreadnought-treemap-color-${e%6+1})`});function q({className:e,slotProps:t={},...n}){return(0,O.jsx)(U,{...n,className:G(W.root,e),slotProps:{...t,plot:{...t.plot,className:G(W.plot,t.plot?.className)},tile:e=>{let n=t.tile?.(e);return{...n,className:G(W.tile,n?.className),style:{...K(e.categoryIndex),...n?.style}}},breadcrumb:{...t.breadcrumb,className:G(i.root,t.breadcrumb?.className)},breadcrumbClassNames:{list:G(i.list,t.breadcrumbClassNames?.list),item:G(i.item,t.breadcrumbClassNames?.item),link:G(i.link,t.breadcrumbClassNames?.link),current:G(i.current,t.breadcrumbClassNames?.current)},navigationButton:{...t.navigationButton,className:G(u.root,u.variants.ghosted,u.sizes.compact,W.navigationButton,t.navigationButton?.className)},tooltip:e=>{let n=t.tooltip?.(e);return{...n,className:G(l.root,W.tooltip,n?.className),style:{...K(e.categoryIndex),...n?.style}}},tooltipTable:{...t.tooltipTable,className:G(W.tooltipTable,t.tooltipTable?.className)},tooltipMark:{...t.tooltipMark,className:G(_.root,W.mark,t.tooltipMark?.className)},tableContainer:{...t.tableContainer,className:G(W.tableContainer,t.tableContainer?.className)},table:{...t.table,className:G(`dreadnought-text-table`,m.root,W.table,t.table?.className)},pagination:{...t.pagination,className:G(W.pagination,t.pagination?.className)},paginationButton:{...t.paginationButton,className:G(u.root,u.variants.secondary,u.sizes.compact,t.paginationButton?.className)},pageInput:{...t.pageInput,className:G(W.pageInput,t.pageInput?.className)}}})}var J=Object.assign(q,{Plot:U.Plot,Breadcrumb:U.Breadcrumb,Location:U.Location,Table:U.Table,Pagination:U.Pagination,Empty:U.Empty}),Y={id:`budget`,label:`Весь бюджет`,children:[{id:`product`,label:`Продукт`,children:[{id:`interfaces`,label:`Интерфейсы`,children:[{id:`web`,label:`Веб-приложение`,value:20},{id:`mobile`,label:`Мобильное приложение`,value:15}]},{id:`backend`,label:`Backend`,value:25}]},{id:`operations`,label:`Эксплуатация`,children:[{id:`infra`,label:`Инфраструктура`,value:25},{id:`support`,label:`Поддержка`,value:15}]}]};function X(){return(0,O.jsx)(J,{label:`Бюджет команды`,description:`Распределение 100 тыс. ₽ по направлениям и проектам`,data:Y,formatValue:e=>`${e} тыс. ₽`})}var Z=`import { Treemap } from '@dreadnought/ui/react';\r
\r
const data = {\r
  id: 'budget',\r
  label: 'Весь бюджет',\r
  children: [\r
    {\r
      id: 'product',\r
      label: 'Продукт',\r
      children: [\r
        {\r
          id: 'interfaces',\r
          label: 'Интерфейсы',\r
          children: [\r
            { id: 'web', label: 'Веб-приложение', value: 20 },\r
            { id: 'mobile', label: 'Мобильное приложение', value: 15 },\r
          ],\r
        },\r
        { id: 'backend', label: 'Backend', value: 25 },\r
      ],\r
    },\r
    {\r
      id: 'operations',\r
      label: 'Эксплуатация',\r
      children: [\r
        { id: 'infra', label: 'Инфраструктура', value: 25 },\r
        { id: 'support', label: 'Поддержка', value: 15 },\r
      ],\r
    },\r
  ],\r
};\r
\r
export function TreemapBasicDemo() {\r
  return (\r
    <Treemap\r
      label="Бюджет команды"\r
      description="Распределение 100 тыс. ₽ по направлениям и проектам"\r
      data={data}\r
      formatValue={(value) => \`\${value} тыс. ₽\`}\r
    />\r
  );\r
}\r
`,ne={id:`disk`,label:`Хранилище`,children:[{id:`media`,label:`Медиафайлы`,children:[{id:`video`,label:`Записи встреч и обучающие видеоролики`,value:800},{id:`photos`,label:`Фотографии`,value:200},{id:`icon`,label:`Иконка приложения`,value:1}]},{id:`docs`,label:`Документы`,value:250},{id:`archive`,label:`Пустой архив`,children:[]}]},re=new Intl.NumberFormat(`ru-RU`,{style:`percent`,maximumFractionDigits:2});function ie(){return(0,O.jsx)(J,{label:`Что занимает место`,data:ne,formatValue:e=>`${e} МБ`,formatPercent:e=>re.format(e)})}var ae=`import { Treemap } from '@dreadnought/ui/react';\r
\r
const data = {\r
  id: 'disk',\r
  label: 'Хранилище',\r
  children: [\r
    {\r
      id: 'media',\r
      label: 'Медиафайлы',\r
      children: [\r
        { id: 'video', label: 'Записи встреч и обучающие видеоролики', value: 800 },\r
        { id: 'photos', label: 'Фотографии', value: 200 },\r
        { id: 'icon', label: 'Иконка приложения', value: 1 },\r
      ],\r
    },\r
    { id: 'docs', label: 'Документы', value: 250 },\r
    { id: 'archive', label: 'Пустой архив', children: [] },\r
  ],\r
};\r
const percent = new Intl.NumberFormat('ru-RU', { style: 'percent', maximumFractionDigits: 2 });\r
\r
export function TreemapDetailsDemo() {\r
  return (\r
    <Treemap\r
      label="Что занимает место"\r
      data={data}\r
      formatValue={(value) => \`\${value} МБ\`}\r
      formatPercent={(value) => percent.format(value)}\r
    />\r
  );\r
}\r
`,oe={id:`projects`,label:`Новые проекты`,children:[{id:`alpha`,label:`Альфа`,value:0},{id:`beta`,label:`Бета`,children:[]}]},se={id:`empty`,label:`Нет проектов`,children:[]};function ce(){let[e,t]=(0,w.useState)(!1);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(f,{variant:`secondary`,onClick:()=>t(!e),children:e?`Вернуть проекты`:`Очистить проекты`}),(0,O.jsx)(J,{label:`Пока без расходов`,data:e?se:oe})]})}var le=`import { useState } from 'react';\r
import { Button, Treemap } from '@dreadnought/ui/react';\r
\r
const data = {\r
  id: 'projects',\r
  label: 'Новые проекты',\r
  children: [\r
    { id: 'alpha', label: 'Альфа', value: 0 },\r
    { id: 'beta', label: 'Бета', children: [] },\r
  ],\r
};\r
const empty = { id: 'empty', label: 'Нет проектов', children: [] };\r
\r
export function TreemapStatesDemo() {\r
  const [cleared, setCleared] = useState(false);\r
  return (\r
    <>\r
      <Button variant="secondary" onClick={() => setCleared(!cleared)}>\r
        {cleared ? 'Вернуть проекты' : 'Очистить проекты'}\r
      </Button>\r
      <Treemap label="Пока без расходов" data={cleared ? empty : data} />\r
    </>\r
  );\r
}\r
`,Q={id:`all`,label:`Все команды`,children:[`Север`,`Юг`].map((e,t)=>({id:`group-${t}`,label:e,children:Array.from({length:50},(e,n)=>({id:`${t}-${n}`,label:`Проект ${t*50+n+1}`,value:100-n}))}))};function ue(){return(0,O.jsx)(J,{label:`100 проектов в двух командах`,data:Q,pageSize:10})}var de=`import { Treemap } from '@dreadnought/ui/react';\r
\r
const data = {\r
  id: 'all',\r
  label: 'Все команды',\r
  children: ['Север', 'Юг'].map((label, group) => ({\r
    id: \`group-\${group}\`,\r
    label,\r
    children: Array.from({ length: 50 }, (_, index) => ({\r
      id: \`\${group}-\${index}\`,\r
      label: \`Проект \${group * 50 + index + 1}\`,\r
      value: 100 - index,\r
    })),\r
  })),\r
};\r
\r
export function TreemapManyDemo() {\r
  return <Treemap label="100 проектов в двух командах" data={data} pageSize={10} />;\r
}\r
`,fe={id:`budget`,label:`Весь бюджет`,children:[{id:`product`,label:`Продукт`,children:[{id:`web`,label:`Веб-приложение`,value:30},{id:`api`,label:`API`,value:30}]},{id:`marketing`,label:`Маркетинг`,value:30},{id:`operations`,label:`Поддержка`,value:10},{id:`reserve`,label:`Резерв`,children:[]}]};function pe(){let{layout:e,page:t,navigate:n}=D();return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Всего: `,e.total,`. Таблица: страница `,t.page,` из `,t.count,`.`]}),(0,O.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,O.jsx)(f,{size:`compact`,variant:`secondary`,disabled:e.path.length===1,onClick:()=>n(e.path[0].id),children:`К общему бюджету`}),(0,O.jsx)(f,{size:`compact`,variant:`secondary`,disabled:t.page===t.count,onClick:()=>t.change(t.page+1),children:`Следующие строки`})]})]})}function me(){return(0,O.jsxs)(J,{data:fe,label:`Плитки с долями и своими действиями`,pageSize:2,children:[(0,O.jsx)(pe,{}),(0,O.jsx)(J.Breadcrumb,{}),(0,O.jsx)(J.Location,{}),(0,O.jsx)(J.Plot,{tooltipContent:({item:e,defaultContent:t})=>(0,O.jsxs)(`div`,{children:[t,(0,O.jsx)(`p`,{children:e.group?`Нажмите, чтобы раскрыть группу`:`Значение листа без агрегирования`})]}),children:({item:e,formatPercent:t,defaultContent:n})=>(0,O.jsxs)(O.Fragment,{children:[n,(0,O.jsx)(`span`,{style:{position:`absolute`,right:8,bottom:8,padding:`2px 6px`,borderRadius:6,background:`var(--dreadnought-color-surface-popup)`,color:`var(--dreadnought-color-text-primary)`,fontSize:12},children:e.share===null?`—`:t(e.share)})]})}),(0,O.jsx)(J.Empty,{}),(0,O.jsx)(J.Table,{}),(0,O.jsx)(J.Pagination,{})]})}var he=`import { Button, Treemap, useTreemap } from '@dreadnought/ui/react';\r
\r
const data = {\r
  id: 'budget',\r
  label: 'Весь бюджет',\r
  children: [\r
    {\r
      id: 'product',\r
      label: 'Продукт',\r
      children: [\r
        { id: 'web', label: 'Веб-приложение', value: 30 },\r
        { id: 'api', label: 'API', value: 30 },\r
      ],\r
    },\r
    { id: 'marketing', label: 'Маркетинг', value: 30 },\r
    { id: 'operations', label: 'Поддержка', value: 10 },\r
    { id: 'reserve', label: 'Резерв', children: [] },\r
  ],\r
};\r
\r
function Controls() {\r
  const { layout, page, navigate } = useTreemap();\r
  return (\r
    <>\r
      <p>\r
        Всего: {layout.total}. Таблица: страница {page.page} из {page.count}.\r
      </p>\r
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
        <Button\r
          size="compact"\r
          variant="secondary"\r
          disabled={layout.path.length === 1}\r
          onClick={() => navigate(layout.path[0].id)}\r
        >\r
          К общему бюджету\r
        </Button>\r
        <Button\r
          size="compact"\r
          variant="secondary"\r
          disabled={page.page === page.count}\r
          onClick={() => page.change(page.page + 1)}\r
        >\r
          Следующие строки\r
        </Button>\r
      </div>\r
    </>\r
  );\r
}\r
\r
export function TreemapCompositionDemo() {\r
  return (\r
    <Treemap data={data} label="Плитки с долями и своими действиями" pageSize={2}>\r
      <Controls />\r
      <Treemap.Breadcrumb />\r
      <Treemap.Location />\r
      <Treemap.Plot\r
        tooltipContent={({ item, defaultContent }) => (\r
          <div>\r
            {defaultContent}\r
            <p>\r
              {item.group ? 'Нажмите, чтобы раскрыть группу' : 'Значение листа без агрегирования'}\r
            </p>\r
          </div>\r
        )}\r
      >\r
        {({ item, formatPercent, defaultContent }) => (\r
          <>\r
            {defaultContent}\r
            <span\r
              style={{\r
                position: 'absolute',\r
                right: 8,\r
                bottom: 8,\r
                padding: '2px 6px',\r
                borderRadius: 6,\r
                background: 'var(--dreadnought-color-surface-popup)',\r
                color: 'var(--dreadnought-color-text-primary)',\r
                fontSize: 12,\r
              }}\r
            >\r
              {item.share === null ? '—' : formatPercent(item.share)}\r
            </span>\r
          </>\r
        )}\r
      </Treemap.Plot>\r
      <Treemap.Empty />\r
      <Treemap.Table />\r
      <Treemap.Pagination />\r
    </Treemap>\r
  );\r
}\r
`,$={...n(`treemap`),title:`Treemap`,description:`Из чего складывается целое: группы и их вложенные элементы.`,usage:`Покажите структуру бюджета, каталога или занятого места. Площадь блока соответствует значению, вложенные прямоугольники — составу группы. Для точного сравнения близких значений лучше BarChart, для нескольких долей без иерархии — PieChart.`,primaryProps:[`data`,`label`,`formatValue`,`formatPercent`,`pageSize`,`onRootChange`],adapterDescription:`TreemapAdapter добавляет переходы по группам, Breadcrumb, Tooltip, таблицу и навигацию коллекций. Button используется для переходов; никаких ссылок с фиктивным адресом.`,logicDescription:`buildTreemapLayout проверяет дерево, суммирует листья и возвращает прямоугольники, путь и доли. Нет React, DOM и CSS.`,notes:[(0,O.jsx)(O.Fragment,{children:`Свои children задают состав и порядок Breadcrumb, Location, Plot, Table, Pagination и Empty. Без children выводится готовый набор, null оставляет подпись. useTreemap возвращает layout открытой группы, page таблицы, navigate, labels, форматы и slotProps. navigate открывает непосредственную дочернюю группу или предка; неизвестные ID и листья игнорируются. Пагинация меняет только таблицу. Location объявляет открытый уровень и принимает фокус в пустой группе; без неё и без плиток фокус возвращается на корень графика.`}),(0,O.jsx)(O.Fragment,{children:`Plot.children получает item, layout, active, labels, formatValue, formatPercent и defaultContent рисунка; tooltipContent — те же поля с defaultContent подсказки. null/undefined/false отключают Tooltip. Исходная фокусируемая обёртка сохраняет ref, имя и события, свой рисунок декоративен, без интерактивных потомков. Части и хук требуют ближайший Treemap[Adapter]. При замене таблицы сохраните точные значения и доли, нулевые элементы и переходы в группы. Данные передавайте неизменяемыми.`}),(0,O.jsx)(O.Fragment,{children:`У листа есть value, у группы — children. Не задавайте оба: сумма группы вычисляется автоматически. Корень data всегда группа; ID уникальны во всём дереве. Отрицательные числа, NaN, Infinity, переполнение суммы и циклы отклоняются.`}),(0,O.jsx)(O.Fragment,{children:`Показываются элементы текущей группы и геометрический предпросмотр следующего уровня. Нажмите группу, чтобы раскрыть её; Breadcrumb возвращает к любому предку. Цвет сохраняет принадлежность к верхней группе. Вложенность поддерживается до 64 уровней.`}),(0,O.jsxs)(O.Fragment,{children:[`Блоки получаются двоичным разбиением по длинной стороне с сохранением порядка children. Это не squarify: сильно отличающиеся значения могут давать узкие полосы. Площадь до декоративных границ пропорциональна значению; границы и подписи не являются дополнительными данными.`,` `,(0,O.jsx)(`a`,{href:`https://d3js.org/d3-hierarchy/treemap`,children:`О способах построения Treemap`}),`.`]}),(0,O.jsx)(O.Fragment,{children:`Доля в группе считается относительно открытой группы, доля от всего — относительно исходного корня. При нулевой сумме доля не определена и показывается «—». Малые и нулевые значения не увеличиваются искусственно; точные данные и переходы всегда доступны в таблице.`}),(0,O.jsx)(O.Fragment,{children:`Tab входит в блоки один раз. Стрелки и Home/End проходят их в порядке данных, не по геометрическому расстоянию. Enter/Space открывают группу, Escape закрывает Tooltip. После возврата фокус попадает на покинутую группу; в пустой группе — на её название.`}),(0,O.jsx)(O.Fragment,{children:`pageSize ограничивает только таблицу: перелистывание не меняет площадь и состав диаграммы. Отрисовываются текущий и следующий уровень, без виртуализации их блоков. Для очень широких деревьев объединяйте элементы в смысловые группы.`}),(0,O.jsx)(O.Fragment,{children:`data должен быть неизменяемым деревом. Замена его ссылки сбрасывает открытый уровень к корню. onRootChange сообщает ID после перехода пользователя; не управляет состоянием и не вызывается при сбросе данных.`})],examples:[{id:`basic`,title:`От направления до конкретного проекта`,description:`На продукт приходится 60% бюджета. Откройте «Продукт», затем «Интерфейсы»: у веб-приложения 20% всего бюджета, но 57,1% бюджета интерфейсов. Вернитесь через Breadcrumb.`,demo:(0,O.jsx)(X,{}),code:Z},{id:`details`,title:`Малые блоки и длинные названия`,description:`Иконка занимает всего 1 МБ — её площадь не увеличена ради подписи. Откройте медиафайлы и найдите иконку через таблицу или клавиатуру. Пустой архив доступен в таблице, но не занимает площадь.`,demo:(0,O.jsx)(ie,{}),code:ae},{id:`states`,title:`Нулевые расходы и пустой набор`,description:`Нулевые проекты остаются в таблице. Проценты не подменяются нулями. Кнопка убирает весь набор и возвращает его; в пустую группу «Бета» можно перейти из таблицы.`,demo:(0,O.jsx)(ce,{}),code:le},{id:`many`,title:`Много элементов без изменения масштаба`,description:`Откройте одну из команд: на диаграмме будут все 50 проектов, а таблица покажет по 10 строк. Листайте таблицу — размеры блоков не меняются.`,demo:(0,O.jsx)(ue,{}),code:de},{id:`composition`,title:`Свои плитки и управление переходами`,description:`На плитках добавлены доли, Tooltip поясняет действие. Откройте группу, затем вернитесь через Breadcrumb или свою кнопку: фокус восстановится. Перелистывание таблицы не меняет плитки.`,demo:(0,O.jsx)(me,{}),code:he}]};function ge(){return(0,O.jsx)(r,{component:`treemap`,doc:$})}export{ge as TreemapPage,$ as treemapDoc};