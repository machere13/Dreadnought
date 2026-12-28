import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.BAf5U5Ar.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./Loader.BjmBxVuQ.js";import{t as o}from"./pickFiles.CH89oL3v.js";import{t as s}from"./useForm.DU6DSZSX.js";import{t as c}from"./Icon.DlaAMtAM.js";import{t as l}from"./Button.CgnZ9k1z.js";import{t as u}from"./Progress.Bk0pHsuZ.js";import{t as d}from"./Form.DhVutE2L.js";var f=/^\.[a-z0-9][a-z0-9._+-]*$/i,p=/^[a-z0-9!#$&^_.+-]+\/(?:[a-z0-9!#$&^_.+-]+|\*)$/i;function m(e,t,n){if(!Number.isSafeInteger(e)||e<t)throw RangeError(`${n} must be a safe integer >= ${t}`)}function h(e,t,n={}){if(!Array.isArray(e)||!n||typeof n!=`object`)throw TypeError(`Upload requires file metadata and constraints`);if(m(t,0,`existingCount`),n.maxCount!==void 0&&m(n.maxCount,1,`maxCount`),n.maxSize!==void 0&&m(n.maxSize,0,`maxSize`),n.multiple!==void 0&&typeof n.multiple!=`boolean`)throw TypeError(`multiple must be boolean`);let r=n.accept??``;if(typeof r!=`string`)throw TypeError(`accept must be a string`);let i=r.trim()?r.toLowerCase().split(`,`).map(e=>e.trim()):[];if(i.some(e=>!f.test(e)&&!p.test(e)))throw TypeError(`accept requires extensions or MIME types`);let a=n.multiple?1/0:1,o=Math.min(a,n.maxCount??1/0),s=[],c=[];return e.forEach((e,r)=>{if(!e||typeof e.name!=`string`||typeof e.type!=`string`)throw TypeError(`File metadata requires name and type strings`);m(e.size,0,`file.size`);let a=!i.length||i.some(t=>{if(t.startsWith(`.`))return e.name.toLowerCase().endsWith(t);let n=e.type.toLowerCase();return t.endsWith(`/*`)?n.startsWith(t.slice(0,-1)):n===t}),l;a?e.size>(n.maxSize??1/0)?l=`size`:t+s.length>=o&&(l=`count`):l=`type`,l?c.push({index:r,reason:l}):s.push(r)}),{accepted:s,rejected:c}}function g(e,t){switch(t.type){case`start`:return e.status===`ready`?{status:`uploading`}:e;case`retry`:return e.status===`error`||e.status===`canceled`?{status:`uploading`}:e;case`progress`:return e.status!==`uploading`||!Number.isFinite(t.value)||t.value<(e.progress??0)||t.value>100?e:{...e,progress:t.value};case`success`:return e.status===`uploading`?{status:`success`,progress:100}:e;case`error`:return e.status===`uploading`?{...e,status:`error`,error:t.error}:e;case`cancel`:return e.status===`uploading`?{...e,status:`canceled`}:e;default:throw TypeError(`Unknown upload event`)}}var _=i(),v={ready:`Готов к отправке`,uploading:`Загружается`,success:`Загружен`,error:`Не удалось загрузить`,canceled:`Загрузка отменена`};function y({item:e,upload:t,slotClassNames:n,renderAction:r,renderProgress:i}){function a(n,i){let a={action:n,label:`${i} ${e.file.name}`,disabled:(n===`start`||n===`retry`)&&t.disabled,onClick(){t[n](e.id)}};return(0,_.jsx)(`span`,{"data-action":n,children:r?r(a):(0,_.jsx)(`button`,{type:`button`,"aria-label":a.label,disabled:a.disabled,onClick:a.onClick,children:i})})}return(0,_.jsxs)(`li`,{"data-upload-id":e.id,"data-state":e.status,"data-slot":`item`,className:n?.item,children:[(0,_.jsxs)(`div`,{"data-slot":`file`,children:[(0,_.jsx)(`span`,{"data-slot":`name`,className:n?.name,children:e.file.name}),(0,_.jsx)(`span`,{"data-slot":`status`,className:n?.status,children:v[e.status]}),e.status===`uploading`&&(i?i(e):(0,_.jsx)(`progress`,{"aria-label":`Загрузка ${e.file.name}`,max:100,value:e.progress}))]}),(0,_.jsxs)(`div`,{"data-slot":`actions`,className:n?.actions,children:[e.status===`ready`&&t.canUpload&&a(`start`,`Загрузить`),e.status===`uploading`&&a(`cancel`,`Отменить`),(e.status===`error`||e.status===`canceled`)&&t.canUpload&&a(`retry`,`Повторить`),a(`remove`,`Удалить`)]})]})}var b=e(t(),1),x={type:`Недопустимый тип файла`,size:`Файл слишком большой`,count:`Превышено количество файлов`};function S(e){return Array.from(e.dataTransfer.types).includes(`Files`)}function C(e){return e.items?.length?Array.from(e.items).flatMap(e=>{if(e.kind!==`file`||e.webkitGetAsEntry?.()?.isDirectory)return[];let t=e.getAsFile();return t?[t]:[]}):Array.from(e.files)}function w({upload:e,label:t,dropzone:n=!1,slotClassNames:r,renderAction:i,renderProgress:a,ref:o,className:s,onDrop:c,onDragEnter:l,onDragLeave:u,onDragOver:d,onFocusCapture:f,onBlurCapture:p,...m}){let h=(0,b.useRef)(null),g=(0,b.useRef)(0),[w,T]=(0,b.useState)(!1),E=(0,b.useRef)(null);(0,b.useImperativeHandle)(o,()=>h.current);function D(){g.current=0,T(!1)}(0,b.useLayoutEffect)(()=>{(e.disabled||!n)&&D()},[e.disabled,n]),(0,b.useLayoutEffect)(()=>{let t=E.current;if(!t||t.element.isConnected||!h.current||(E.current=null,e.items.some(e=>e.id===t.id)))return;let n=h.current.ownerDocument;if(n.activeElement&&n.activeElement!==n.body)return;let r=h.current.querySelectorAll(`[data-upload-id]`);(r[Math.min(t.index,r.length-1)]?.querySelector(`button:not([disabled])`)??h.current.querySelector(`[data-action="pick"] button`))?.focus()},[e.items]);let O={action:`pick`,label:t,disabled:e.disabled||e.picking,onClick(){e.pick()}},k=[...e.items.map(e=>`${e.file.name}: ${v[e.status]}`),...e.rejections.map(e=>`${e.file.name}: ${x[e.reason]}`),...e.pickFailed?[`Не удалось открыть выбор файлов`]:[]].join(`. `);return(0,_.jsxs)(`div`,{...m,ref:h,"data-ui":`upload`,"data-dropzone":n||void 0,"data-dragging":w||void 0,"data-disabled":e.disabled||void 0,className:[r?.root,s].filter(Boolean).join(` `),onFocusCapture:t=>{f?.(t);let n=t.target.closest(`[data-upload-id]`);E.current=n?{id:n.dataset.uploadId,element:t.target,index:e.items.findIndex(e=>e.id===n.dataset.uploadId)}:null},onBlurCapture:e=>{p?.(e),e.target.isConnected&&(E.current=null)},onDragEnter:t=>{l?.(t),!t.defaultPrevented&&n&&!e.disabled&&S(t)&&(t.preventDefault(),g.current++,T(!0))},onDragLeave:t=>{u?.(t),!(t.defaultPrevented||!n||e.disabled)&&(g.current=Math.max(0,g.current-1),g.current||T(!1))},onDragOver:t=>{d?.(t),!t.defaultPrevented&&n&&!e.disabled&&S(t)&&(t.preventDefault(),t.dataTransfer.dropEffect=`copy`)},onDrop:t=>{c?.(t),D(),!t.defaultPrevented&&n&&!e.disabled&&S(t)&&(t.preventDefault(),e.add(C(t.dataTransfer)))},children:[(0,_.jsxs)(`div`,{"data-slot":`dropzone`,className:r?.dropzone,"aria-busy":e.picking||void 0,children:[n&&(0,_.jsx)(`span`,{children:`Перетащите файлы сюда или выберите их кнопкой`}),(0,_.jsx)(`span`,{"data-action":`pick`,children:i?i(O):(0,_.jsx)(`button`,{type:`button`,onClick:O.onClick,disabled:O.disabled,children:t})})]}),e.items.length>0&&(0,_.jsx)(`ul`,{"data-slot":`list`,className:r?.list,"aria-label":`Выбранные файлы`,children:e.items.map(t=>(0,_.jsx)(y,{item:t,upload:e,slotClassNames:r,renderAction:i,renderProgress:a},t.id))}),e.rejections.length>0&&(0,_.jsx)(`div`,{"data-slot":`rejections`,className:r?.rejections,children:e.rejections.map((e,t)=>(0,_.jsxs)(`p`,{children:[e.file.name,`: `,x[e.reason]]},t))}),e.pickFailed&&(0,_.jsx)(`p`,{"data-slot":`rejections`,children:`Не удалось открыть выбор файлов`}),(0,_.jsx)(`span`,{role:`status`,"aria-live":`polite`,"aria-atomic":`true`,style:{position:`absolute`,width:1,height:1,padding:0,margin:-1,overflow:`hidden`,clipPath:`inset(50%)`,whiteSpace:`nowrap`,border:0},children:k})]})}async function T(e,t,n,r,i){try{await t(e,{signal:n.signal,onProgress(e){r()&&i({type:`progress`,value:e})}}),r()&&i({type:`success`})}catch(e){r()&&i({type:`error`,error:e})}}function E(e={}){if(h([],0,e),e.autoUpload&&!e.upload)throw TypeError(`autoUpload requires an upload handler`);let[t,n]=(0,b.useState)({items:[],rejections:[],picking:!1,pickFailed:!1,pickError:void 0}),r=(0,b.useRef)(t),i=(0,b.useRef)(e),a=(0,b.useRef)(!0),s=(0,b.useRef)(0),c=(0,b.useRef)(new Map),l=(0,b.useRef)(null);function u(e){r.current=e,a.current&&n(e)}function d(e,t){let n=r.current.items.map(n=>{if(n.id!==e)return n;let r=g(n,t);return r===n?n:{...n,status:r.status,progress:r.progress,error:r.error}});u({...r.current,items:n})}function f(e){let t=c.current.get(e);return c.current.delete(e),t}function p(){let e=l.current;l.current=null,e?.abort()}(0,b.useLayoutEffect)(()=>{i.current=e}),(0,b.useLayoutEffect)(()=>(a.current=!0,n(r.current),()=>{a.current=!1,p();let e=[...c.current.values()];c.current.clear(),u({...r.current,picking:!1,items:r.current.items.map(e=>e.status===`uploading`?{...e,...g(e,{type:`cancel`})}:e)}),e.forEach(e=>e.abort())}),[]);async function m(e,t){let n=i.current.upload;if(!a.current||i.current.disabled||!n)return;let o=r.current.items.find(t=>t.id===e);if(!o||c.current.has(e)||g(o,{type:t})===o)return;let s=new AbortController;c.current.set(e,s),d(e,{type:t}),await T(o.file,n,s,()=>a.current&&c.current.get(e)===s&&!s.signal.aborted&&r.current.items.some(t=>t.id===e),t=>d(e,t)),c.current.get(e)===s&&c.current.delete(e)}function _(e){if(!a.current||i.current.disabled)return;let t=h(e,r.current.items.length,i.current),n=t.accepted.map(t=>({id:String(++s.current),file:e[t],status:`ready`}));u({...r.current,items:[...r.current.items,...n],rejections:t.rejected.map(({index:t,reason:n})=>({file:e[t],reason:n}))}),i.current.autoUpload&&n.forEach(e=>{m(e.id,`start`)})}async function v(){if(!a.current||i.current.disabled||l.current)return;let e=new AbortController;l.current=e,u({...r.current,picking:!0,pickFailed:!1,pickError:void 0});try{let t=await o({accept:i.current.accept,multiple:i.current.multiple,signal:e.signal});a.current&&l.current===e&&t.length&&_(t)}catch(t){a.current&&l.current===e&&u({...r.current,pickFailed:!0,pickError:t})}finally{a.current&&l.current===e&&(l.current=null,u({...r.current,picking:!1}))}}function y(e){let t=f(e);d(e,{type:`cancel`}),t?.abort()}function x(e){let t=f(e);u({...r.current,items:r.current.items.filter(t=>t.id!==e)}),t?.abort()}function S(){let e=[...c.current.values()];c.current.clear(),p(),u({items:[],rejections:[],picking:!1,pickFailed:!1,pickError:void 0}),e.forEach(e=>e.abort())}return{...t,disabled:e.disabled??!1,canUpload:!!e.upload,pick:v,add:_,cancel:y,remove:x,clear:S,start:e=>m(e,`start`),retry:e=>m(e,`retry`),async startAll(){let e=r.current.items.filter(e=>e.status===`ready`).map(e=>e.id);await Promise.all(e.map(e=>m(e,`start`)))}}}var D={root:`dreadnought-upload ${{upload:`_upload_va3ov_3`}.upload}`};function O({action:e,label:t,disabled:n,onClick:r}){return e===`pick`||e===`start`?(0,_.jsx)(l,{type:`button`,size:`compact`,"aria-label":t,disabled:n,onClick:r,children:e===`start`?`Загрузить`:t}):(0,_.jsx)(l,{type:`button`,size:`compact`,variant:`ghosted`,"aria-label":t,disabled:n,onClick:r,icon:(0,_.jsx)(c,{name:e===`retry`?`redo`:`close`})})}function k({className:e,...t}){return(0,_.jsx)(w,{...t,className:[D.root,e].filter(Boolean).join(` `),renderAction:e=>(0,_.jsx)(O,{...e}),renderProgress:e=>e.progress===void 0?(0,_.jsx)(a,{label:`Загрузка ${e.file.name}`}):(0,_.jsx)(u,{value:e.progress,"aria-label":`Загрузка ${e.file.name}`})})}function A(){let e=E({multiple:!0});return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`,width:`100%`},children:[(0,_.jsx)(k,{upload:e,label:`Выбрать файлы`,dropzone:!0,"data-testid":`docs-upload`}),(0,_.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:12},children:[(0,_.jsxs)(`p`,{style:{margin:0},children:[`В списке файлов: `,e.items.length,`. Файлы не отправляются на сервер.`]}),e.items.length>0&&(0,_.jsx)(l,{variant:`ghosted`,size:`compact`,onClick:e.clear,children:`Очистить список`})]})]})}var j=`import { useUpload } from '@dreadnought/react/logic';\r
import { Button, Upload } from '@dreadnought/ui/react';\r
\r
export function UploadDemo() {\r
  const upload = useUpload({ multiple: true });\r
  return (\r
    <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>\r
      <Upload upload={upload} label="Выбрать файлы" dropzone data-testid="docs-upload" />\r
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>\r
        <p style={{ margin: 0 }}>В списке файлов: {upload.items.length}. Файлы не отправляются на сервер.</p>\r
        {upload.items.length > 0 && (\r
          <Button variant="ghosted" size="compact" onClick={upload.clear}>\r
            Очистить список\r
          </Button>\r
        )}\r
      </div>\r
    </div>\r
  );\r
}\r
`;function M(){let e=E({accept:`.pdf,image/*`,multiple:!0,maxCount:3,maxSize:10485760});return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,_.jsx)(k,{upload:e,label:`Выбрать PDF или изображения`,dropzone:!0,"data-testid":`docs-upload-limits`}),(0,_.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:12},children:[(0,_.jsxs)(`p`,{style:{margin:0},children:[`Принято файлов: `,e.items.length,` из 3. Максимум 10 МиБ на файл.`]}),e.items.length>0&&(0,_.jsx)(l,{variant:`ghosted`,size:`compact`,onClick:e.clear,children:`Очистить список`})]})]})}var N=`import { useUpload } from '@dreadnought/react/logic';\r
import { Button, Upload } from '@dreadnought/ui/react';\r
\r
export function UploadLimitsDemo() {\r
  const upload = useUpload({\r
    accept: '.pdf,image/*',\r
    multiple: true,\r
    maxCount: 3,\r
    maxSize: 10 * 1024 * 1024,\r
  });\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      <Upload\r
        upload={upload}\r
        label="Выбрать PDF или изображения"\r
        dropzone\r
        data-testid="docs-upload-limits"\r
      />\r
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>\r
        <p style={{ margin: 0 }}>Принято файлов: {upload.items.length} из 3. Максимум 10 МиБ на файл.</p>\r
        {upload.items.length > 0 && (\r
          <Button variant="ghosted" size="compact" onClick={upload.clear}>\r
            Очистить список\r
          </Button>\r
        )}\r
      </div>\r
    </div>\r
  );\r
}\r
`;function P(){let e=(0,b.useRef)(0),[t,n]=(0,b.useState)([]);function r(e){n(t=>t.filter(t=>t.id!==e))}let i=E({multiple:!0,maxCount:3,upload:(t,{signal:i,onProgress:a})=>new Promise((o,s)=>{let c=++e.current,l=!1;function u(e){l||(l=!0,i.removeEventListener(`abort`,d),r(c),e?s(e):o())}function d(){u()}n(e=>[...e,{id:c,name:t.name,onProgress:a,resolve(){u()},reject(e){u(e)}}]),i.addEventListener(`abort`,d,{once:!0})})});return(0,_.jsxs)(`div`,{style:{display:`grid`,gap:`1rem`,width:`100%`},children:[(0,_.jsx)(`p`,{children:`Симуляция отправки: без сети, прогресс и результат задаются кнопками.`}),(0,_.jsx)(k,{upload:i,label:`Выбрать для отправки`,dropzone:!0}),(0,_.jsx)(l,{variant:`outlined`,size:`compact`,onClick:()=>{i.add([new File([`Demo`],`example.txt`,{type:`text/plain`})])},children:`Добавить пример файла`}),t.map(e=>(0,_.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.5rem`,alignItems:`center`},children:[(0,_.jsx)(`span`,{style:{overflowWrap:`anywhere`},children:e.name}),(0,_.jsx)(l,{size:`compact`,variant:`outlined`,onClick:()=>e.onProgress(50),children:`Прогресс 50%`}),(0,_.jsx)(l,{size:`compact`,variant:`outlined`,onClick:e.resolve,children:`Успех`}),(0,_.jsx)(l,{size:`compact`,variant:`ghosted`,onClick:()=>e.reject(Error(`Имитация ошибки загрузки`)),children:`Ошибка`})]},e.id))]})}var F=`import { useRef, useState } from 'react';\r
import { useUpload } from '@dreadnought/react/logic';\r
import { Button, Upload } from '@dreadnought/ui/react';\r
\r
type Attempt = {\r
  id: number;\r
  name: string;\r
  onProgress(value: number): void;\r
  resolve(): void;\r
  reject(error: unknown): void;\r
};\r
\r
export function UploadLifecycleDemo() {\r
  const sequence = useRef(0);\r
  const [attempts, setAttempts] = useState<Attempt[]>([]);\r
  function forget(id: number) {\r
    setAttempts((current) => current.filter((attempt) => attempt.id !== id));\r
  }\r
  const upload = useUpload({\r
    multiple: true,\r
    maxCount: 3,\r
    upload: (file, { signal, onProgress }) =>\r
      new Promise<void>((resolve, reject) => {\r
        const id = ++sequence.current;\r
        let settled = false;\r
        function finish(error?: unknown) {\r
          if (settled) return;\r
          settled = true;\r
          signal.removeEventListener('abort', cancel);\r
          forget(id);\r
          if (error) reject(error);\r
          else resolve();\r
        }\r
        function cancel() {\r
          finish();\r
        }\r
        setAttempts((current) => [\r
          ...current,\r
          {\r
            id,\r
            name: file.name,\r
            onProgress,\r
            resolve() {\r
              finish();\r
            },\r
            reject(error) {\r
              finish(error);\r
            },\r
          },\r
        ]);\r
        signal.addEventListener('abort', cancel, { once: true });\r
      }),\r
  });\r
  return (\r
    <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>\r
      <p>Симуляция отправки: без сети, прогресс и результат задаются кнопками.</p>\r
      <Upload upload={upload} label="Выбрать для отправки" dropzone />\r
      <Button\r
        variant="outlined"\r
        size="compact"\r
        onClick={() => {\r
          upload.add([new File(['Demo'], 'example.txt', { type: 'text/plain' })]);\r
        }}\r
      >\r
        Добавить пример файла\r
      </Button>\r
      {attempts.map((attempt) => (\r
        <div\r
          key={attempt.id}\r
          style={{\r
            display: 'flex',\r
            flexWrap: 'wrap',\r
            gap: '0.5rem',\r
            alignItems: 'center',\r
          }}\r
        >\r
          <span style={{ overflowWrap: 'anywhere' }}>{attempt.name}</span>\r
          <Button size="compact" variant="outlined" onClick={() => attempt.onProgress(50)}>\r
            Прогресс 50%\r
          </Button>\r
          <Button size="compact" variant="outlined" onClick={attempt.resolve}>\r
            Успех\r
          </Button>\r
          <Button\r
            size="compact"\r
            variant="ghosted"\r
            onClick={() => attempt.reject(new Error('Имитация ошибки загрузки'))}\r
          >\r
            Ошибка\r
          </Button>\r
        </div>\r
      ))}\r
    </div>\r
  );\r
}\r
`;function I(){let e=s({initialValues:{}}),t=E({multiple:!0,maxCount:3}),[n,r]=(0,b.useState)(null);return(0,_.jsxs)(d,{form:e,onFinish:()=>r(t.items.map(e=>e.file.name)),onReset:()=>{t.clear(),r(null)},children:[(0,_.jsx)(k,{upload:t,label:`Прикрепить документы`,dropzone:!0,"data-testid":`form-upload`}),(0,_.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,_.jsx)(l,{type:`submit`,children:`Сохранить список`}),(0,_.jsx)(l,{type:`reset`,variant:`outlined`,children:`Сбросить`})]}),n!==null&&(0,_.jsxs)(`div`,{role:`status`,"aria-label":`Сохранённый список файлов`,children:[(0,_.jsxs)(`p`,{children:[`Файлов в сохранённом списке: `,n.length]}),(0,_.jsx)(`p`,{children:n.length?n.join(`, `):`Список пуст`})]})]})}var L=`import { useState } from 'react';\r
import { useForm, useUpload } from '@dreadnought/react/logic';\r
import { Button, Form, Upload } from '@dreadnought/ui/react';\r
\r
export function UploadFormDemo() {\r
  const form = useForm({ initialValues: {} });\r
  const upload = useUpload({ multiple: true, maxCount: 3 });\r
  const [saved, setSaved] = useState<string[] | null>(null);\r
  return (\r
    <Form\r
      form={form}\r
      onFinish={() => setSaved(upload.items.map((item) => item.file.name))}\r
      onReset={() => {\r
        upload.clear();\r
        setSaved(null);\r
      }}\r
    >\r
      <Upload upload={upload} label="Прикрепить документы" dropzone data-testid="form-upload" />\r
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
        <Button type="submit">Сохранить список</Button>\r
        <Button type="reset" variant="outlined">\r
          Сбросить\r
        </Button>\r
      </div>\r
      {saved !== null && (\r
        <div role="status" aria-label="Сохранённый список файлов">\r
          <p>Файлов в сохранённом списке: {saved.length}</p>\r
          <p>{saved.length ? saved.join(', ') : 'Список пуст'}</p>\r
        </div>\r
      )}\r
    </Form>\r
  );\r
}\r
`,R={...n(`upload`),title:`Upload`,usage:`Для вложений, которые выбирают с устройства или перетаскивают на страницу. Компонент показывает список и состояние; способ отправки на сервер задаёте вы.`,primaryProps:[`upload`,`dropzone`,`label`],description:`Выбор файлов с устройства или перетаскиванием, со списком и состояниями загрузки.`,adapterDescription:`Доступная кнопка выбора, dropzone и список файлов без оформления.`,logicDescription:`useUpload управляет файлами и запросами; чистые правила доступны в core.`,examples:[{id:`selection`,title:`Выбрать файлы без отправки`,description:`Нажмите «Выбрать файлы» или перетащите несколько файлов в область. Они появятся в списке со статусом «Готов к отправке», но никуда не отправятся: у useUpload нет обработчика upload. Крестик удаляет один файл, «Очистить список» — все.`,demo:(0,_.jsx)(A,{}),code:j},{id:`limits`,title:`Тип, размер и количество файлов`,description:`Принимаются PDF и изображения: максимум три файла, каждый не больше 10 МиБ. Перетащите неподходящий файл или добавьте четвёртый — появится причина отказа. Удалите принятый файл, чтобы освободить место. Даже успешно загруженные файлы занимают место, пока вы их не удалите.`,demo:(0,_.jsx)(M,{}),code:N},{id:`lifecycle`,title:`Прогресс, ошибка, отмена и повтор`,description:`Добавьте пример файла и начните загрузку. Кнопками задайте 50%, успех или ошибку; после ошибки повторите попытку, во время загрузки — отмените. Только «Успех» завершает операцию. Сеть не используется.`,demo:(0,_.jsx)(P,{}),code:F},{id:`form`,title:`Список вложений в Form`,description:`Прикрепите до трёх документов и нажмите «Сохранить список»: ниже появятся количество и имена файлов на момент сохранения. Это локальный результат, без отправки на сервер. «Сбросить» очищает результат и файлы через явный вызов upload.clear().`,demo:(0,_.jsx)(I,{}),code:L}],notes:[(0,_.jsx)(_.Fragment,{children:`Передайте upload(file, {signal, onProgress}) для отправки на свой сервер.`}),(0,_.jsx)(_.Fragment,{children:`Fetch сам не сообщает прогресс отправки.`}),(0,_.jsx)(_.Fragment,{children:`accept и maxSize проверяют метаданные; сервер должен проверить содержимое.`}),(0,_.jsx)(_.Fragment,{children:`Отмена не гарантирует удаления файла на сервере.`}),(0,_.jsx)(_.Fragment,{children:`При сбросе Form вызывайте upload.clear() явно.`}),(0,_.jsx)(_.Fragment,{children:`Файлы сохраняются до удаления или очистки.`})]};function z(){return(0,_.jsx)(r,{component:`upload`,doc:R})}export{z as UploadPage,R as uploadDoc};