import{i as e,t}from"./react.DB-4Zxce.js";import{n,t as r}from"./ComponentPage.Bl6v3xK0.js";import{t as i}from"./jsx-runtime.BzgyUtJl.js";import{t as a}from"./useForm.DU6DSZSX.js";import{t as o}from"./Select.Ci1Ana00.js";import{t as s}from"./Button.CgnZ9k1z.js";import{t as c}from"./Input.sRCprvWo.js";import{r as l}from"./Table.C_x5tq-3.js";import{t as u}from"./Form.BbkTq7Tt.js";import{t as d}from"./FormField.DTzbKMKe.js";var f={view:`_view_fuybd_3`,panel:`_panel_fuybd_41`,actions:`_actions_fuybd_55`},p=e(t(),1),m=i();function h(e){try{return/^https?:\/\//i.test(e)&&!!new URL(e).hostname}catch{return!1}}function g(e,t,n,r){let{key:i,type:a=`text`,required:o,options:s}=e,c={name:i,required:o,"data-testid":r?i:void 0};if(a===`checkbox`)return(0,m.jsx)(`input`,{...c,type:`checkbox`,checked:t[i]===!0,onChange:e=>n(e.target.checked)});let l={...c,value:String(t[i]??``),onChange:e=>n(e.target.value)};if(a===`select`){let e=typeof s==`function`?s(t):s;return(0,m.jsxs)(`select`,{...l,disabled:!e?.length,children:[(0,m.jsx)(`option`,{value:``,children:`Выберите`}),e?.map(e=>(0,m.jsx)(`option`,{children:e},e))]})}return a===`textarea`?(0,m.jsx)(`textarea`,{...l}):(0,m.jsx)(`input`,{...l,type:a})}function _(e){let t=e.fields.map(({key:e,type:t})=>[e,t??`text`]).sort(([e],[t])=>String(e).localeCompare(String(t)));return(0,m.jsx)(v,{...e},JSON.stringify(t))}function v({title:e,fields:t,resetOnChange:n,onSubmit:r,renderResult:i,testIds:o=!1}){let c=Object.fromEntries(t.map(e=>[e.key,e.type!==`checkbox`&&``])),{values:l,setValue:d,reset:_}=a({initialValues:c,resetOnChange:n}),v=t.filter(e=>!e.visible||e.visible(l)),y=(0,p.useRef)(null),[b,x]=(0,p.useState)(!1),[S,C]=(0,p.useState)(``),[w,T]=(0,p.useState)();(0,p.useLayoutEffect)(()=>()=>y.current?.abort(),[]);function E(){y.current?.abort(),y.current=null,x(!1),C(``),T(void 0)}async function D(){if(y.current)return;E();let e=Object.fromEntries(v.map(({key:e})=>[e,l[e]]));for(let{key:t,label:n,type:r,required:i,options:a}of v){let o=e[t],s=typeof o==`string`?o.trim():o;if(i&&!s)return C(`Заполните поле «`+n+`»`);if(r===`select`&&o&&!(typeof a==`function`?a(l):a)?.includes(String(o)))return C(`Выберите поле «`+n+`» заново`);if(r===`url`&&s&&!h(String(s)))return C(n+` — укажите полный адрес с http:// или https://`)}let t=new AbortController;y.current=t,x(!0);try{let n=await r(e,t.signal);t.signal.aborted||T({value:n})}catch(e){t.signal.aborted||C(e instanceof Error?e.message:String(e))}finally{y.current===t&&(y.current=null,x(!1))}}return(0,m.jsxs)(`section`,{className:f.view,children:[e&&(0,m.jsx)(`h1`,{children:e}),(0,m.jsxs)(u,{className:f.panel,noValidate:!0,onSubmit:e=>{e.preventDefault(),D()},children:[v.map(e=>(0,m.jsxs)(`label`,{"data-kind":e.type,children:[(0,m.jsxs)(`span`,{children:[e.label,e.required&&` *`]}),g(e,l,t=>{E(),d(e.key,t)},o)]},e.key)),S&&(0,m.jsx)(`div`,{role:`alert`,"data-testid":o?`error`:void 0,children:S}),(0,m.jsxs)(`div`,{className:f.actions,children:[(0,m.jsx)(s,{type:`submit`,disabled:b,"data-testid":o?`submit`:void 0,children:b?`Отправка…`:`Отправить`}),(0,m.jsx)(s,{type:`button`,variant:`ghosted`,"data-testid":o?`reset`:void 0,onClick:()=>{E(),_()},children:`Сбросить`})]})]}),w&&i&&(0,m.jsx)(`output`,{"data-testid":o?`result`:void 0,children:i(w.value)})]})}function y(){return(0,m.jsx)(_,{title:`Доставка`,fields:[{key:`mode`,label:`Способ`,type:`select`,required:!0,options:[`Курьер`,`Самовывоз`]},{key:`address`,label:`Адрес`,required:!0,visible:e=>e.mode===`Курьер`}],resetOnChange:{mode:[`address`]},onSubmit:e=>e,renderResult:e=>JSON.stringify(e)})}var b=`import { FormView } from '@dreadnought/ui/react';\r
export function FormViewDemo() {\r
  return <FormView title="Доставка"\r
    fields={[\r
      { key: 'mode', label: 'Способ', type: 'select', required: true, options: ['Курьер', 'Самовывоз'] },\r
      { key: 'address', label: 'Адрес', required: true, visible: v => v.mode === 'Курьер' },\r
    ]}\r
    resetOnChange={{ mode: ['address'] }}\r
    onSubmit={values => values}\r
    renderResult={values => JSON.stringify(values)}\r
  />;\r
}\r
`,x={name:async(e,t,{signal:n})=>{if(!e.trim())return`Введите имя`;if(await Promise.resolve(),!n.aborted)return e.toLowerCase()===`admin`?`Это имя занято`:void 0},password:e=>e.length>=6?void 0:`Минимум 6 символов`,confirmation:(e,t)=>e===t.password?void 0:`Пароли не совпадают`,role:e=>e?void 0:`Выберите роль`,accepted:e=>e?void 0:`Нужно согласие`};function S(){let[e,t]=(0,p.useState)(``),n=a({initialValues:{name:``,password:``,confirmation:``,role:null,accepted:!1},validators:x}),r=n.field(`role`),i=n.field(`accepted`);return(0,m.jsxs)(u,{form:n,onFinish:e=>{let n=e.role===`editor`?`Редактор`:`Читатель`;t(`Сохранено: ${e.name}. Роль: ${n}. Согласие: да`)},onReset:()=>t(``),style:{maxWidth:`32rem`,width:`100%`},children:[[`name`,`password`,`confirmation`].map(e=>{let t=n.field(e),r={name:`Имя`,password:`Пароль`,confirmation:`Подтверждение пароля`}[e];return(0,m.jsx)(d,{label:r,error:t.error,required:!0,help:e===`name`?`Имя admin зарезервировано в этом примере. Запросов к серверу нет.`:void 0,children:n=>(0,m.jsx)(c,{...n,type:e===`name`?`text`:`password`,autoComplete:e===`name`?`off`:`new-password`,value:t.value,onChange:e=>t.setValue(e.target.value),onBlur:t.onBlur,invalid:t.error!==void 0,required:!0})},e)}),(0,m.jsx)(d,{label:`Роль`,error:r.error,required:!0,children:e=>(0,m.jsx)(o,{...e,value:r.value,onValueChange:r.setValue,onBlur:r.onBlur,invalid:r.error!==void 0,options:[{value:`reader`,label:`Читатель`},{value:`editor`,label:`Редактор`}]})}),(0,m.jsx)(d,{error:i.error,children:e=>(0,m.jsx)(l,{...e,checked:i.value,invalid:i.error!==void 0,onChange:e=>i.setValue(e.target.checked),onBlur:i.onBlur,required:!0,children:`Принимаю условия`})}),(0,m.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--dreadnought-spacing-x2)`},children:[(0,m.jsx)(s,{type:`submit`,loading:n.submitting,children:`Сохранить`}),(0,m.jsx)(s,{type:`reset`,variant:`secondary`,children:`Сбросить`})]}),e&&(0,m.jsx)(`div`,{role:`status`,children:e}),n.submitError!==void 0&&(0,m.jsx)(`div`,{role:`alert`,children:`Не удалось сохранить. Попробуйте снова.`}),Object.keys(n.validationFailures).length>0&&(0,m.jsx)(`div`,{role:`alert`,children:`Ошибка проверки. Попробуйте снова.`})]})}var C=`import { useState } from 'react';\r
import { useForm } from '@dreadnought/react/logic';\r
import { Button, Checkbox, Form, FormField, Input, Select } from '@dreadnought/ui/react';\r
import type { FormValidators } from '@dreadnought/core';\r
\r
type Values = {\r
  name: string;\r
  password: string;\r
  confirmation: string;\r
  role: string | null;\r
  accepted: boolean;\r
};\r
\r
const validators: FormValidators<Values> = {\r
  name: async (value, _values, { signal }) => {\r
    if (!value.trim()) return 'Введите имя';\r
    await Promise.resolve();\r
    if (signal.aborted) return;\r
    return value.toLowerCase() === 'admin' ? 'Это имя занято' : undefined;\r
  },\r
  password: (value) => (value.length >= 6 ? undefined : 'Минимум 6 символов'),\r
  confirmation: (value, values) => (value === values.password ? undefined : 'Пароли не совпадают'),\r
  role: (value) => (value ? undefined : 'Выберите роль'),\r
  accepted: (value) => (value ? undefined : 'Нужно согласие'),\r
};\r
\r
export function FormDemo() {\r
  const [saved, setSaved] = useState('');\r
  const form = useForm<Values>({\r
    initialValues: { name: '', password: '', confirmation: '', role: null, accepted: false },\r
    validators,\r
  });\r
  const role = form.field('role');\r
  const accepted = form.field('accepted');\r
  return (\r
    <Form\r
      form={form}\r
      onFinish={(values) => {\r
        const roleLabel = values.role === 'editor' ? 'Редактор' : 'Читатель';\r
        setSaved(\`Сохранено: \${values.name}. Роль: \${roleLabel}. Согласие: да\`);\r
      }}\r
      onReset={() => setSaved('')}\r
      style={{ maxWidth: '32rem', width: '100%' }}\r
    >\r
      {(['name', 'password', 'confirmation'] as const).map((key) => {\r
        const field = form.field(key);\r
        const label = { name: 'Имя', password: 'Пароль', confirmation: 'Подтверждение пароля' }[\r
          key\r
        ];\r
        return (\r
          <FormField\r
            key={key}\r
            label={label}\r
            error={field.error}\r
            required\r
            help={\r
              key === 'name'\r
                ? 'Имя admin зарезервировано в этом примере. Запросов к серверу нет.'\r
                : undefined\r
            }\r
          >\r
            {(props) => (\r
              <Input\r
                {...props}\r
                type={key === 'name' ? 'text' : 'password'}\r
                autoComplete={key === 'name' ? 'off' : 'new-password'}\r
                value={field.value}\r
                onChange={(event) => field.setValue(event.target.value)}\r
                onBlur={field.onBlur}\r
                invalid={field.error !== undefined}\r
                required\r
              />\r
            )}\r
          </FormField>\r
        );\r
      })}\r
      <FormField label="Роль" error={role.error} required>\r
        {(props) => (\r
          <Select\r
            {...props}\r
            value={role.value}\r
            onValueChange={role.setValue}\r
            onBlur={role.onBlur}\r
            invalid={role.error !== undefined}\r
            options={[\r
              { value: 'reader', label: 'Читатель' },\r
              { value: 'editor', label: 'Редактор' },\r
            ]}\r
          />\r
        )}\r
      </FormField>\r
      <FormField error={accepted.error}>\r
        {(props) => (\r
          <Checkbox\r
            {...props}\r
            checked={accepted.value}\r
            invalid={accepted.error !== undefined}\r
            onChange={(event) => accepted.setValue(event.target.checked)}\r
            onBlur={accepted.onBlur}\r
            required\r
          >\r
            Принимаю условия\r
          </Checkbox>\r
        )}\r
      </FormField>\r
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--dreadnought-spacing-x2)' }}>\r
        <Button type="submit" loading={form.submitting}>\r
          Сохранить\r
        </Button>\r
        <Button type="reset" variant="secondary">\r
          Сбросить\r
        </Button>\r
      </div>\r
      {saved && <div role="status">{saved}</div>}\r
      {form.submitError !== undefined && (\r
        <div role="alert">Не удалось сохранить. Попробуйте снова.</div>\r
      )}\r
      {Object.keys(form.validationFailures).length > 0 && (\r
        <div role="alert">Ошибка проверки. Попробуйте снова.</div>\r
      )}\r
    </Form>\r
  );\r
}\r
`,w={name:e=>e.trim()?void 0:`Введите имя`};function T(){let[e,t]=(0,p.useState)(``),n=a({initialValues:{name:``},validators:w}),r=n.field(`name`);return(0,m.jsxs)(u,{form:n,onFinish:e=>t(e.name.trim()),onReset:()=>t(``),style:{maxWidth:`32rem`,width:`100%`},children:[(0,m.jsx)(d,{label:`Имя для сохранения`,required:!0,error:r.error,help:r.error?void 0:`Имя появится под формой после сохранения`,children:e=>(0,m.jsx)(c,{...e,name:`name`,required:!0,value:r.value,onChange:e=>r.setValue(e.currentTarget.value),onBlur:r.onBlur})}),(0,m.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,m.jsx)(s,{type:`submit`,loading:n.submitting,children:`Сохранить имя`}),(0,m.jsx)(s,{type:`reset`,variant:`ghosted`,children:`Очистить форму`})]}),e&&(0,m.jsxs)(`p`,{role:`status`,children:[`Сохранено имя: `,e]})]})}var E=`import { useState } from 'react';\r
import { useForm } from '@dreadnought/react/logic';\r
import { Button, Form, FormField, Input } from '@dreadnought/ui/react';\r
\r
const validators = {\r
  name: (value: string) => (value.trim() ? undefined : 'Введите имя'),\r
};\r
\r
export function FormBasicDemo() {\r
  const [saved, setSaved] = useState('');\r
  const form = useForm({ initialValues: { name: '' }, validators });\r
  const name = form.field('name');\r
  return (\r
    <Form\r
      form={form}\r
      onFinish={(values) => setSaved(values.name.trim())}\r
      onReset={() => setSaved('')}\r
      style={{ maxWidth: '32rem', width: '100%' }}\r
    >\r
      <FormField label="Имя для сохранения" required error={name.error} help={name.error ? undefined : "Имя появится под формой после сохранения"}>\r
        {(props) => (\r
          <Input\r
            {...props}\r
            name="name"\r
            required\r
            value={name.value}\r
            onChange={(event) => name.setValue(event.currentTarget.value)}\r
            onBlur={name.onBlur}\r
          />\r
        )}\r
      </FormField>\r
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
        <Button type="submit" loading={form.submitting}>\r
          Сохранить имя\r
        </Button>\r
        <Button type="reset" variant="ghosted">\r
          Очистить форму\r
        </Button>\r
      </div>\r
      {saved && <p role="status">Сохранено имя: {saved}</p>}\r
    </Form>\r
  );\r
}\r
`,D={dev:[{value:`library`,label:`Библиотека`}],design:[{value:`docs`,label:`Документация`}]},O=async(e,t)=>{if(await Promise.resolve(),!t.aborted&&e.toLowerCase()===`admin`)return`Этот код занят`};function k({team:e,value:t,error:n,onChange:r,onBlur:i}){return(0,m.jsx)(d,{label:`Проект`,error:n,required:!0,children:a=>(0,m.jsx)(o,{...a,name:`project`,value:t,onValueChange:r,onBlur:i,disabled:!e,invalid:n!==void 0,options:e===`dev`?D.dev:e===`design`?D.design:[]})})}function A({checkCode:e=O}){let[t,n]=(0,p.useState)(``),r=(0,p.useMemo)(()=>({team:e=>e?void 0:`Выберите команду`,project:(e,t)=>(t.team===`dev`?D.dev:t.team===`design`?D.design:[]).some(t=>t.value===e)?void 0:`Выберите проект команды`,code:(t,n,{signal:r})=>t.trim()?e(t.trim(),r):`Введите код заявки`}),[e]),i=a({initialValues:{team:null,project:null,code:``},resetOnChange:{team:[`project`]},validators:r}),l=i.field(`team`),f=i.field(`project`),h=i.field(`code`);return(0,m.jsxs)(u,{form:i,style:{maxWidth:`32rem`,width:`100%`},onReset:()=>n(``),onFinish:async e=>{if(await Promise.resolve(),e.code.trim().toLowerCase()===`offline`)throw Error(`Сервис недоступен`);n(`Отправленная заявка: ${e.project} / ${e.code.trim()}`)},children:[(0,m.jsx)(d,{label:`Команда`,required:!0,error:l.error,children:e=>(0,m.jsx)(o,{...e,name:`team`,value:l.value,onBlur:l.onBlur,invalid:l.error!==void 0,onValueChange:e=>{l.setValue(e),n(``)},options:[{value:`dev`,label:`Разработка`},{value:`design`,label:`Дизайн`}]})}),(0,m.jsx)(k,{team:l.value,value:f.value,error:f.error,onChange:f.setValue,onBlur:f.onBlur}),(0,m.jsx)(d,{label:`Код заявки`,required:!0,error:h.error,help:`admin занят; offline имитирует ошибку сохранения. Запросов к серверу нет.`,children:e=>(0,m.jsx)(c,{...e,name:`code`,value:h.value,onChange:e=>h.setValue(e.currentTarget.value),onBlur:h.onBlur,invalid:h.error!==void 0})}),(0,m.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,m.jsx)(s,{type:`submit`,loading:i.submitting,children:`Отправить заявку`}),(0,m.jsx)(s,{type:`reset`,variant:`secondary`,children:`Сбросить заявку`})]}),i.validating&&(0,m.jsx)(`p`,{role:`status`,children:`Проверяем код…`}),i.submitError!==void 0&&(0,m.jsx)(`p`,{role:`alert`,children:`Не удалось сохранить. Попробуйте снова.`}),t&&(0,m.jsx)(`p`,{role:`status`,children:t})]})}var j=`import { useMemo, useState } from 'react';\r
import { useForm } from '@dreadnought/react/logic';\r
import type { FormValidators } from '@dreadnought/core';\r
import { Button, Form, FormField, Input, Select } from '@dreadnought/ui/react';\r
\r
type Values = { team: string | null; project: string | null; code: string };\r
type CheckCode = (code: string, signal: AbortSignal) => Promise<string | undefined>;\r
\r
const projects = {\r
  dev: [{ value: 'library', label: 'Библиотека' }],\r
  design: [{ value: 'docs', label: 'Документация' }],\r
};\r
\r
const checkLocalCode: CheckCode = async (code, signal) => {\r
  await Promise.resolve();\r
  if (!signal.aborted && code.toLowerCase() === 'admin') return 'Этот код занят';\r
};\r
\r
function ProjectField({\r
  team,\r
  value,\r
  error,\r
  onChange,\r
  onBlur,\r
}: {\r
  team: string | null;\r
  value: string | null;\r
  error?: string;\r
  onChange: (value: string | null) => void;\r
  onBlur: () => void;\r
}) {\r
  return (\r
    <FormField label="Проект" error={error} required>\r
      {(control) => (\r
        <Select\r
          {...control}\r
          name="project"\r
          value={value}\r
          onValueChange={onChange}\r
          onBlur={onBlur}\r
          disabled={!team}\r
          invalid={error !== undefined}\r
          options={team === 'dev' ? projects.dev : team === 'design' ? projects.design : []}\r
        />\r
      )}\r
    </FormField>\r
  );\r
}\r
\r
export function FormCompositionDemo({ checkCode = checkLocalCode }: { checkCode?: CheckCode }) {\r
  const [saved, setSaved] = useState('');\r
  const validators = useMemo<FormValidators<Values>>(\r
    () => ({\r
      team: (value) => (value ? undefined : 'Выберите команду'),\r
      project: (value, values) => {\r
        const options =\r
          values.team === 'dev' ? projects.dev : values.team === 'design' ? projects.design : [];\r
        return options.some((item) => item.value === value) ? undefined : 'Выберите проект команды';\r
      },\r
      code: (value, _values, { signal }) =>\r
        value.trim() ? checkCode(value.trim(), signal) : 'Введите код заявки',\r
    }),\r
    [checkCode],\r
  );\r
  const form = useForm<Values>({\r
    initialValues: { team: null, project: null, code: '' },\r
    resetOnChange: { team: ['project'] },\r
    validators,\r
  });\r
  const team = form.field('team');\r
  const project = form.field('project');\r
  const code = form.field('code');\r
  return (\r
    <Form\r
      form={form}\r
      style={{ maxWidth: '32rem', width: '100%' }}\r
      onReset={() => setSaved('')}\r
      onFinish={async (values) => {\r
        await Promise.resolve();\r
        if (values.code.trim().toLowerCase() === 'offline') throw new Error('Сервис недоступен');\r
        setSaved(\`Отправленная заявка: \${values.project} / \${values.code.trim()}\`);\r
      }}\r
    >\r
      <FormField label="Команда" required error={team.error}>\r
        {(control) => (\r
          <Select\r
            {...control}\r
            name="team"\r
            value={team.value}\r
            onBlur={team.onBlur}\r
            invalid={team.error !== undefined}\r
            onValueChange={(value) => {\r
              team.setValue(value);\r
              setSaved('');\r
            }}\r
            options={[\r
              { value: 'dev', label: 'Разработка' },\r
              { value: 'design', label: 'Дизайн' },\r
            ]}\r
          />\r
        )}\r
      </FormField>\r
      <ProjectField\r
        team={team.value}\r
        value={project.value}\r
        error={project.error}\r
        onChange={project.setValue}\r
        onBlur={project.onBlur}\r
      />\r
      <FormField\r
        label="Код заявки"\r
        required\r
        error={code.error}\r
        help="admin занят; offline имитирует ошибку сохранения. Запросов к серверу нет."\r
      >\r
        {(control) => (\r
          <Input\r
            {...control}\r
            name="code"\r
            value={code.value}\r
            onChange={(event) => code.setValue(event.currentTarget.value)}\r
            onBlur={code.onBlur}\r
            invalid={code.error !== undefined}\r
          />\r
        )}\r
      </FormField>\r
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>\r
        <Button type="submit" loading={form.submitting}>\r
          Отправить заявку\r
        </Button>\r
        <Button type="reset" variant="secondary">\r
          Сбросить заявку\r
        </Button>\r
      </div>\r
      {form.validating && <p role="status">Проверяем код…</p>}\r
      {form.submitError !== undefined && (\r
        <p role="alert">Не удалось сохранить. Попробуйте снова.</p>\r
      )}\r
      {saved && <p role="status">{saved}</p>}\r
    </Form>\r
  );\r
}\r
`,M={...n(`form`),title:`Form`,usage:`Для связанных полей с проверкой, отправкой и сбросом. FormField связывает подпись и ошибку с конкретным полем; состояние хранит useForm.`,primaryProps:[`form`,`onFinish`,`FormField.label`,`FormField.error`,`FormField.help`,`FormField.required`,`FormField.children`],description:`Форма со связанными значениями полей, проверками, отправкой и сбросом.`,adapterDescription:`Нативная форма и доступные названия, подсказки и ошибки без оформления.`,logicDescription:`useForm управляет проверками и отправкой; чистые функции core доступны без React.`,examples:[{id:`basic`,title:`Одно поле: проверка, сохранение и сброс`,description:`Нажмите «Сохранить имя» с пустым полем — появится «Введите имя». Введите имя и сохраните: результат появится под кнопками, без запроса к серверу. «Очистить форму» вернёт начальное пустое значение и уберёт результат. value, onChange и onBlur подключаются к полю явно.`,demo:(0,m.jsx)(T,{}),code:E},{id:`view`,title:`FormView и зависимые поля`,description:`Выберите доставку курьером и введите адрес. При переходе на самовывоз FormView скроет поле и очистит адрес. Нажмите «Отправить», чтобы увидеть, какие значения попадут в заявку. Пример работает локально.`,demo:(0,m.jsx)(y,{}),code:b},{id:`fields`,title:`Связанные поля и разные контроли`,description:`Заполните имя, пароль от шести символов, совпадающее подтверждение, роль и согласие. Имя admin зарезервировано. «Сохранить» покажет результат без паролей; «Сбросить» очистит форму. Проверка имени имитируется локально.`,demo:(0,m.jsx)(S,{}),code:C},{id:`composition`,title:`Своя форма: команда и зависимый проект`,description:`Выберите команду и проект. Смена команды очищает проект. Код admin занят, offline показывает ошибку сохранения; другой код позволяет отправить заявку. Сброс отменяет текущую проверку. ProjectField собран из публичных компонентов и form.field без внутреннего кода библиотеки. Запросы имитируются локально; результат показывает снимок отправленных значений.`,demo:(0,m.jsx)(A,{}),code:j}],notes:[(0,m.jsx)(m.Fragment,{children:`Подключайте value/checked и обработчики явно.`}),(0,m.jsx)(m.Fragment,{children:`validateOn: blur по умолчанию, change или submit; перед отправкой проверки обязательны.`}),(0,m.jsx)(m.Fragment,{children:`Правила получают значения всей формы и signal.`}),(0,m.jsx)(m.Fragment,{children:`Храните функции правил стабильно.`}),(0,m.jsx)(m.Fragment,{children:`resetOnChange возвращает зависимые поля к начальным значениям за одно обновление. При смене команды проект сбрасывается, а код заявки сохраняется.`}),(0,m.jsx)(m.Fragment,{children:`reset() восстанавливает начальные значения, reset(values) заменяет их.`}),(0,m.jsx)(m.Fragment,{children:`Объекты сравниваются по ссылке; вложенных путей и списков полей пока нет.`})]};function N(){return(0,m.jsx)(r,{component:`form`,doc:M})}export{N as FormPage,M as formDoc};