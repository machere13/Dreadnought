import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.CXtsTB8d.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{n as a}from"./SelectionMark.BS-7_h0W.js";import{t as o}from"./Button.COqypZuO.js";function s(e,t){if(!Number.isFinite(e)||e<0||!Number.isFinite(t)||t<0)throw RangeError(`Countdown values must be finite and nonnegative.`);return Math.max(0,e-t)}function c({open:e=!0,type:t=`info`}={}){return{open:e,rootProps:{role:e?t===`error`||t===`warning`?`alert`:`status`:void 0,"aria-atomic":!0}}}var l=e(t(),1);function u({open:e,defaultOpen:t=!0,duration:n=3e3,onOpenChange:r}={}){if(s(n,0),n>2147483647)throw RangeError(`Toast duration exceeds the browser timer limit.`);let[i,a]=(0,l.useState)(t),[o,c]=(0,l.useState)(!1),[u,d]=(0,l.useState)(!1),f=e??i,p=(0,l.useRef)(n),m=(0,l.useRef)(!1),h=(0,l.useRef)(r);(0,l.useEffect)(()=>{h.current=r},[r]);let g=(0,l.useCallback)(()=>{m.current||(m.current=!0,a(!1),h.current?.(!1))},[]);return(0,l.useEffect)(()=>{p.current=n,m.current=!1,f||(c(!1),d(!1))},[n,f]),(0,l.useEffect)(()=>{if(!f||n===0||o||u||m.current)return;let e=Date.now(),t=setTimeout(g,p.current);return()=>{clearTimeout(t),p.current=s(p.current,Math.max(0,Date.now()-e))}},[f,n,o,u,g]),{open:f,close:g,setHovered:c,setFocused:d}}var d=i();function f({title:e,description:t,type:n=`info`,icon:r,action:i,closable:a=!0,closeIcon:o,closeLabel:s=`Close notification`,open:l,defaultOpen:f,duration:p,onOpenChange:m,slotClassNames:h,onMouseEnter:g,onMouseLeave:_,onFocus:v,onBlur:y,onKeyDown:b,...x}){let S=u({open:l,defaultOpen:f,duration:p,onOpenChange:m}),C=c({open:S.open,type:n});return C.open?(0,d.jsxs)(`div`,{...C.rootProps,...x,"data-ui":`toast`,"data-type":n,onMouseEnter:e=>{S.setHovered(!0),g?.(e)},onMouseLeave:e=>{S.setHovered(!1),_?.(e)},onFocus:e=>{S.setFocused(!0),v?.(e)},onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||S.setFocused(!1),y?.(e)},onKeyDown:e=>{b?.(e),!e.defaultPrevented&&!e.nativeEvent.isComposing&&e.key===`Escape`&&a&&(e.preventDefault(),S.close())},children:[r!=null&&(0,d.jsx)(`span`,{"data-slot":`icon`,className:h?.icon,"aria-hidden":`true`,children:r}),(0,d.jsxs)(`div`,{"data-slot":`content`,className:h?.content,children:[(0,d.jsx)(`div`,{"data-slot":`title`,className:h?.title,children:e}),t!=null&&(0,d.jsx)(`div`,{"data-slot":`description`,className:h?.description,children:t}),i!=null&&(0,d.jsx)(`div`,{"data-slot":`action`,className:h?.action,children:i})]}),a&&(0,d.jsx)(`button`,{type:`button`,"data-slot":`close`,className:h?.close,"aria-label":s,onClick:S.close,children:o??`Close`})]}):null}function p({placement:e=`top-end`,...t}){return(0,d.jsx)(`div`,{role:`region`,"aria-label":`Notifications`,...t,"data-ui":`toast-viewport`,"data-placement":e})}function m({maxCount:e}={}){if(e!==void 0&&(!Number.isSafeInteger(e)||e<1))throw RangeError(`Toast maxCount must be a positive safe integer.`);let t=e??1/0,n=(0,l.useId)(),r=(0,l.useRef)(0),[i,a]=(0,l.useState)([]);(0,l.useEffect)(()=>{a(e=>e.length>t?e.slice(-t):e)},[t,i.length]);let o=(0,l.useCallback)(e=>{let t=`${n}-${r.current++}`,i={id:t,props:{...e}};return a(e=>[...e,i]),t},[n]),s=(0,l.useCallback)((e,t)=>{let n={...t};a(t=>t.map(t=>t.id===e?{...t,props:{...t.props,...n}}:t))},[]),c=(0,l.useCallback)(e=>{a(t=>t.filter(t=>t.id!==e))},[]),u=(0,l.useCallback)(()=>a([]),[]);return{items:i.slice(-t).map(e=>({id:e.id,props:{...e.props,open:!0,onOpenChange:t=>{t||c(e.id)}}})),add:o,update:s,remove:c,clear:u}}var h={root:`_root_193ys_3`,viewport:`_viewport_193ys_29`,"toast-enter":`_toast-enter_193ys_1`,content:`_content_193ys_49`,title:`_title_193ys_59`,description:`_description_193ys_65`,action:`_action_193ys_73`,icon:`_icon_193ys_79`,close:`_close_193ys_109`},g={root:h.root,viewport:h.viewport,icon:h.icon,content:h.content,title:`dreadnought-text-toast-title ${h.title}`,description:`dreadnought-text-toast-description ${h.description}`,action:h.action,close:h.close},_={info:`info-circle`,success:`check-circle`,warning:`warning`,error:`close-circle`};function v({type:e=`info`,icon:t,closeIcon:n,slotClassNames:r,className:i,...o}){let s={icon:[g.icon,r?.icon].filter(Boolean).join(` `),content:[g.content,r?.content].filter(Boolean).join(` `),title:[g.title,r?.title].filter(Boolean).join(` `),description:[g.description,r?.description].filter(Boolean).join(` `),action:[g.action,r?.action].filter(Boolean).join(` `),close:[g.close,r?.close].filter(Boolean).join(` `)};return(0,d.jsx)(f,{...o,type:e,icon:t===void 0?(0,d.jsx)(a,{name:_[e]}):t,closeIcon:n??(0,d.jsx)(a,{name:`close`}),slotClassNames:s,className:[g.root,i].filter(Boolean).join(` `)})}function y({className:e,...t}){return(0,d.jsx)(p,{...t,className:[g.viewport,e].filter(Boolean).join(` `)})}function b(){let[e,t]=(0,l.useState)(!1);return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(o,{disabled:e,onClick:()=>t(!0),children:`Показать уведомление`}),(0,d.jsx)(y,{placement:`bottom-end`,"aria-label":`Уведомления`,children:(0,d.jsx)(v,{open:e,onOpenChange:t,title:`Изменения сохранены`,type:`success`,duration:3e3,closeLabel:`Закрыть уведомление`})})]})}var x=`import { useState } from 'react';\r
import { Button, Toast, ToastViewport } from '@dreadnought/ui/react';\r
\r
export function ToastBasicDemo() {\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <div>\r
      <Button disabled={open} onClick={() => setOpen(true)}>\r
        Показать уведомление\r
      </Button>\r
      <ToastViewport placement="bottom-end" aria-label="Уведомления">\r
        <Toast\r
          open={open}\r
          onOpenChange={setOpen}\r
          title="Изменения сохранены"\r
          type="success"\r
          duration={3000}\r
          closeLabel="Закрыть уведомление"\r
        />\r
      </ToastViewport>\r
    </div>\r
  );\r
}\r
`;function S(){let e=m({maxCount:3}),[t,n]=(0,l.useState)(null),r=e.items.some(e=>e.id===t);return(0,d.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:[(0,d.jsx)(o,{onClick:()=>e.add({title:`Ещё одно уведомление`,type:`success`,closeLabel:`Закрыть уведомление`}),children:`Добавить в очередь`}),(0,d.jsx)(o,{variant:`secondary`,onClick:()=>{r&&t?(e.update(t,{title:`Сохранено`,type:`success`,duration:3e3}),n(null)):n(e.add({title:`Сохраняем`,duration:0,closeLabel:`Закрыть уведомление`}))},children:r?`Завершить сохранение`:`Начать сохранение`}),(0,d.jsx)(o,{variant:`ghosted`,onClick:()=>{e.clear(),n(null)},children:`Закрыть все`}),(0,d.jsx)(y,{placement:`top-end`,"aria-label":`Очередь сохранения`,children:e.items.map(({id:e,props:t})=>(0,d.jsx)(v,{...t},e))})]})}var C=`import { useState } from 'react';\r
import { Button, Toast, ToastViewport } from '@dreadnought/ui/react';\r
import { useToastQueue } from '@dreadnought/react/logic';\r
\r
export function ToastQueueDemo() {\r
  const queue = useToastQueue({ maxCount: 3 });\r
  const [savingId, setSavingId] = useState<string | null>(null);\r
  const saving = queue.items.some((item) => item.id === savingId);\r
  return (\r
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>\r
      <Button\r
        onClick={() =>\r
          queue.add({\r
            title: 'Ещё одно уведомление',\r
            type: 'success',\r
            closeLabel: 'Закрыть уведомление',\r
          })\r
        }\r
      >\r
        Добавить в очередь\r
      </Button>\r
      <Button\r
        variant="secondary"\r
        onClick={() => {\r
          if (saving && savingId) {\r
            queue.update(savingId, { title: 'Сохранено', type: 'success', duration: 3000 });\r
            setSavingId(null);\r
          } else {\r
            setSavingId(\r
              queue.add({ title: 'Сохраняем', duration: 0, closeLabel: 'Закрыть уведомление' }),\r
            );\r
          }\r
        }}\r
      >\r
        {saving ? 'Завершить сохранение' : 'Начать сохранение'}\r
      </Button>\r
      <Button\r
        variant="ghosted"\r
        onClick={() => {\r
          queue.clear();\r
          setSavingId(null);\r
        }}\r
      >\r
        Закрыть все\r
      </Button>\r
      <ToastViewport placement="top-end" aria-label="Очередь сохранения">\r
        {queue.items.map(({ id, props }) => (\r
          <Toast key={id} {...props} />\r
        ))}\r
      </ToastViewport>\r
    </div>\r
  );\r
}\r
`,w=[{placement:`top-start`,label:`Сверху слева`},{placement:`top`,label:`Сверху по центру`},{placement:`top-end`,label:`Сверху справа`},{placement:`bottom-start`,label:`Снизу слева`},{placement:`bottom`,label:`Снизу по центру`},{placement:`bottom-end`,label:`Снизу справа`}];function T(){let[e,t]=(0,l.useState)(w[5]),[n,r]=(0,l.useState)(!1);return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[w.map(e=>(0,d.jsx)(o,{variant:`secondary`,onClick:()=>{t(e),r(!0)},children:e.label},e.placement)),(0,d.jsx)(y,{placement:e.placement,"aria-label":`Положения уведомлений`,children:(0,d.jsx)(v,{open:n,onOpenChange:r,title:`Положение: ${e.label}`,duration:3e3,closeLabel:`Закрыть пример положения`})})]})}var E=`import { useState } from 'react';\r
import { Button, Toast, ToastViewport } from '@dreadnought/ui/react';\r
\r
const positions = [\r
  { placement: 'top-start', label: 'Сверху слева' },\r
  { placement: 'top', label: 'Сверху по центру' },\r
  { placement: 'top-end', label: 'Сверху справа' },\r
  { placement: 'bottom-start', label: 'Снизу слева' },\r
  { placement: 'bottom', label: 'Снизу по центру' },\r
  { placement: 'bottom-end', label: 'Снизу справа' },\r
] as const;\r
\r
export function ToastPlacementDemo() {\r
  const [position, setPosition] = useState<(typeof positions)[number]>(positions[5]);\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>\r
      {positions.map((option) => (\r
        <Button\r
          key={option.placement}\r
          variant="secondary"\r
          onClick={() => {\r
            setPosition(option);\r
            setOpen(true);\r
          }}\r
        >\r
          {option.label}\r
        </Button>\r
      ))}\r
      <ToastViewport placement={position.placement} aria-label="Положения уведомлений">\r
        <Toast\r
          open={open}\r
          onOpenChange={setOpen}\r
          title={\`Положение: \${position.label}\`}\r
          duration={3000}\r
          closeLabel="Закрыть пример положения"\r
        />\r
      </ToastViewport>\r
    </div>\r
  );\r
}\r
`;function D(){let[e,t]=(0,l.useState)(!1),[n,r]=(0,l.useState)(!1);return(0,d.jsxs)(`div`,{children:[(0,d.jsx)(o,{disabled:e,onClick:()=>{r(!1),t(!0)},children:`Показать ошибку`}),(0,d.jsx)(y,{placement:`bottom-end`,"aria-label":`Результат повторной попытки`,children:(0,d.jsx)(v,{open:e,onOpenChange:t,title:n?`Повторная попытка выполнена`:`Не удалось сохранить`,description:n?`Демонстрационный результат, без запроса на сервер.`:`Нажмите «Повторить» или закройте уведомление.`,type:n?`success`:`error`,duration:n?3e3:0,closeLabel:`Закрыть результат`,action:n?void 0:(0,d.jsx)(o,{size:`compact`,onClick:()=>r(!0),children:`Повторить`})})})]})}var O=`import { useState } from 'react';\r
import { Button, Toast, ToastViewport } from '@dreadnought/ui/react';\r
\r
export function ToastActionDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [retried, setRetried] = useState(false);\r
  return (\r
    <div>\r
      <Button\r
        disabled={open}\r
        onClick={() => {\r
          setRetried(false);\r
          setOpen(true);\r
        }}\r
      >\r
        Показать ошибку\r
      </Button>\r
      <ToastViewport placement="bottom-end" aria-label="Результат повторной попытки">\r
        <Toast\r
          open={open}\r
          onOpenChange={setOpen}\r
          title={retried ? 'Повторная попытка выполнена' : 'Не удалось сохранить'}\r
          description={\r
            retried\r
              ? 'Демонстрационный результат, без запроса на сервер.'\r
              : 'Нажмите «Повторить» или закройте уведомление.'\r
          }\r
          type={retried ? 'success' : 'error'}\r
          duration={retried ? 3000 : 0}\r
          closeLabel="Закрыть результат"\r
          action={\r
            retried ? undefined : (\r
              <Button size="compact" onClick={() => setRetried(true)}>\r
                Повторить\r
              </Button>\r
            )\r
          }\r
        />\r
      </ToastViewport>\r
    </div>\r
  );\r
}\r
`,k={...n(`toast`),title:`Toast`,usage:`Для короткого результата действия: сохранено, скопировано или не удалось выполнить. Ошибку, которую нужно исправить в поле, показывайте рядом с полем, а не только в Toast.`,primaryProps:[`title`,`description`,`type`,`duration`,`open`,`onOpenChange`,`ToastViewport.placement`],description:`Временное уведомление о результате действия. Не меняет раскладку страницы и не перехватывает фокус.`,adapterDescription:`Адаптер сохраняет разметку и поведение без оформления темы.`,notes:[`ToastViewport задаёт положение уведомлений.`,`duration измеряется в миллисекундах; 0 отключает таймер.`,`useToastQueue возвращает items и add/update/remove/clear; передавайте item.props в Toast, чтобы закрытие удаляло запись из очереди.`],examples:[{id:`basic`,title:`Одно уведомление`,description:`Нажмите кнопку: уведомление появится справа снизу и закроется через 3 секунды либо по крестику. Пока оно видно, повторный запуск недоступен. Наведение или фокус приостанавливают таймер.`,demo:(0,d.jsx)(b,{}),code:x},{id:`queue`,title:`Очередь и обновление уведомления`,description:`Добавьте несколько уведомлений: справа сверху видны до трёх. «Начать сохранение» создаёт бессрочное уведомление; «Завершить сохранение» обновляет его и закрывает через 3 секунды. «Закрыть все» очищает очередь. Сохранение имитируется локально.`,demo:(0,d.jsx)(S,{}),code:C},{id:`toast-placement`,title:`Шесть положений`,description:`Выберите положение и откройте уведомление. Закройте его крестиком перед следующим примером. Положение задаётся ToastViewport; в приложении достаточно одного общего контейнера. «Слева/справа» здесь соответствуют направлению LTR.`,demo:(0,d.jsx)(T,{}),code:E},{id:`toast-action`,title:`Ошибка с повторной попыткой`,description:`«Показать ошибку» создаёт уведомление type="error" без таймера: duration={0}. «Повторить» в action меняет его на success и включает 3 секунды показа. Это имитация результата, без сетевого запроса. Крестик закрывает оба состояния.`,demo:(0,d.jsx)(D,{}),code:O}]};function A(){return(0,d.jsx)(r,{component:`toast`,doc:k})}export{A as ToastPage,k as toastDoc};