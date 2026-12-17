import{i as e,t}from"./react.DB-4Zxce.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{n as r}from"./modalPresentation.5HgXty_e.js";import{n as i}from"./SelectionMark.BS-7_h0W.js";import{t as a}from"./Button.COqypZuO.js";import{t as o}from"./Input.ByrbPZIJ.js";import{t as s}from"./Descriptions.CqwgEgYh.js";import{t as c}from"./FormField.SJODev6s.js";import{t as l}from"./Card.CFBvW3Mw.js";function u({items:e,current:t}){let n=Math.max(1,Math.min(Number.isFinite(t)?Math.trunc(t):1,e.length));return e.map(({disabled:e},t)=>{let r=t+1,i=r===n?`current`:r<n?`complete`:`pending`;return{number:r,status:i,canActivate:i!==`current`&&!e}})}var d=n();function f({completeIndicator:e,items:t,current:n,onChange:r,"aria-label":i,"aria-labelledby":a,...o}){if(t.length===0)return null;let s=u({items:t,current:n});return(0,d.jsx)(`ol`,{...o,role:`list`,"aria-label":i??(a?void 0:`Этапы`),"aria-labelledby":a,"data-ui":`steps`,children:t.map(({id:t,title:n,description:i,disabled:a},o)=>{let{number:c,status:l,canActivate:u}=s[o],f=(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`span`,{"data-slot":`number`,"aria-hidden":`true`,children:c}),(0,d.jsxs)(`span`,{"data-slot":`content`,children:[(0,d.jsxs)(`span`,{"data-slot":`title`,children:[n,l===`complete`&&e]}),i!=null&&i!==!1&&(0,d.jsx)(`span`,{"data-slot":`description`,children:i})]})]});return(0,d.jsx)(`li`,{"data-slot":`item`,"data-status":l,"aria-current":l===`current`?`step`:void 0,"aria-disabled":r&&a&&l!==`current`?!0:void 0,children:r&&u?(0,d.jsx)(`button`,{"data-slot":`step`,type:`button`,onClick:()=>r(c),children:f}):(0,d.jsx)(`span`,{"data-slot":`step`,children:f})},t)})})}var p={root:`_root_1ain7_3`};function m({orientation:e=`horizontal`,className:t,...n}){return(0,d.jsx)(f,{completeIndicator:(0,d.jsx)(`span`,{"data-slot":`complete-indicator`,"aria-hidden":`true`,children:(0,d.jsx)(i,{name:`check`})}),...n,className:[p.root,t].filter(Boolean).join(` `),"data-orientation":e})}var h=e(t(),1),g=[{id:`team`,title:`Команда и проект`},{id:`details`,title:`Детали заявки`},{id:`review`,title:`Проверка и отправка`}],_=[{name:`team`,label:`Команда`,step:1},{name:`project`,label:`Проект`,step:1},{name:`purpose`,label:`Цель заявки`,step:2}],v={team:``,project:``,purpose:``};function y(){let[e,t]=(0,h.useState)(v),[n,i]=(0,h.useState)(1),[u,f]=(0,h.useState)(!1),p=(0,h.useRef)(null),y=(0,h.useRef)(!1);(0,h.useEffect)(()=>{y.current&&(y.current=!1,p.current?.focus())},[n,u]);function b(e){y.current=!0,i(e)}return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[!u&&(0,d.jsx)(m,{"aria-label":`Этапы заявки`,current:n,items:g.map((e,t)=>({...e,disabled:t+1>n})),onChange:b}),(0,d.jsx)(l,{size:`compact`,title:(0,d.jsx)(`h4`,{ref:p,tabIndex:-1,style:{margin:0,width:`fit-content`},children:u?`Заявка отправлена`:g[n-1].title}),children:u?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(`p`,{children:[`Заявка на проект «`,e.project.trim(),`» принята в демо.`]}),(0,d.jsx)(a,{variant:`outlined`,onClick:()=>{t(v),b(1),f(!1)},children:`Создать новую заявку`})]}):(0,d.jsxs)(r,{onSubmit:e=>{e.preventDefault(),n<g.length?b(n+1):(y.current=!0,f(!0))},children:[n===g.length?(0,d.jsx)(s,{"aria-label":`Данные заявки`,columns:2,items:_.map(({name:t,label:n})=>({id:t,label:n,value:e[t].trim(),span:t===`purpose`?`full`:1}))}):_.filter(e=>e.step===n).map(({name:n,label:r})=>(0,d.jsx)(c,{label:r,required:!0,children:r=>(0,d.jsx)(o,{...r,name:n,required:!0,pattern:`.*\\S.*`,value:e[n],onChange:e=>{let r=e.currentTarget.value;t(e=>({...e,[n]:r}))}})},n)),(0,d.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[n>1&&(0,d.jsx)(a,{type:`button`,variant:`outlined`,onClick:()=>b(n-1),children:`Назад`}),(0,d.jsx)(a,{type:`submit`,children:n<g.length?`Далее`:`Отправить заявку`})]})]})})]})}var b=`import { useEffect, useRef, useState } from 'react';\r
import { Button, Card, Descriptions, Form, FormField, Input, Steps } from '@dreadnought/ui/react';\r
\r
const steps = [\r
  { id: 'team', title: 'Команда и проект' },\r
  { id: 'details', title: 'Детали заявки' },\r
  { id: 'review', title: 'Проверка и отправка' },\r
];\r
const fields = [\r
  { name: 'team', label: 'Команда', step: 1 },\r
  { name: 'project', label: 'Проект', step: 1 },\r
  { name: 'purpose', label: 'Цель заявки', step: 2 },\r
] as const;\r
const initialValues = { team: '', project: '', purpose: '' };\r
\r
export function StepsProjectDemo() {\r
  const [values, setValues] = useState(initialValues);\r
  const [current, setCurrent] = useState(1);\r
  const [submitted, setSubmitted] = useState(false);\r
  const heading = useRef<HTMLHeadingElement>(null);\r
  const focusHeading = useRef(false);\r
\r
  useEffect(() => {\r
    if (focusHeading.current) {\r
      focusHeading.current = false;\r
      heading.current?.focus();\r
    }\r
  }, [current, submitted]);\r
\r
  function goTo(step: number) {\r
    focusHeading.current = true;\r
    setCurrent(step);\r
  }\r
\r
  return (\r
    <div style={{ display: 'grid', gap: 16 }}>\r
      {!submitted && (\r
        <Steps\r
          aria-label="Этапы заявки"\r
          current={current}\r
          items={steps.map((step, index) => ({ ...step, disabled: index + 1 > current }))}\r
          onChange={goTo}\r
        />\r
      )}\r
      <Card\r
        size="compact"\r
        title={\r
          <h4 ref={heading} tabIndex={-1} style={{ margin: 0, width: 'fit-content' }}>\r
            {submitted ? 'Заявка отправлена' : steps[current - 1].title}\r
          </h4>\r
        }\r
      >\r
        {submitted ? (\r
          <>\r
            <p>Заявка на проект «{values.project.trim()}» принята в демо.</p>\r
            <Button\r
              variant="outlined"\r
              onClick={() => {\r
                setValues(initialValues);\r
                goTo(1);\r
                setSubmitted(false);\r
              }}\r
            >\r
              Создать новую заявку\r
            </Button>\r
          </>\r
        ) : (\r
          <Form\r
            onSubmit={(event) => {\r
              event.preventDefault();\r
              if (current < steps.length) {\r
                goTo(current + 1);\r
              } else {\r
                focusHeading.current = true;\r
                setSubmitted(true);\r
              }\r
            }}\r
          >\r
            {current === steps.length ? (\r
              <Descriptions\r
                aria-label="Данные заявки"\r
                columns={2}\r
                items={fields.map(({ name, label }) => ({\r
                  id: name,\r
                  label,\r
                  value: values[name].trim(),\r
                  span: name === 'purpose' ? 'full' : 1,\r
                }))}\r
              />\r
            ) : (\r
              fields\r
                .filter((field) => field.step === current)\r
                .map(({ name, label }) => (\r
                  <FormField key={name} label={label} required>\r
                    {(props) => (\r
                      <Input\r
                        {...props}\r
                        name={name}\r
                        required\r
                        pattern={'.*\\\\S.*'}\r
                        value={values[name]}\r
                        onChange={(event) => {\r
                          const value = event.currentTarget.value;\r
                          setValues((draft) => ({ ...draft, [name]: value }));\r
                        }}\r
                      />\r
                    )}\r
                  </FormField>\r
                ))\r
            )}\r
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>\r
              {current > 1 && (\r
                <Button type="button" variant="outlined" onClick={() => goTo(current - 1)}>\r
                  Назад\r
                </Button>\r
              )}\r
              <Button type="submit">{current < steps.length ? 'Далее' : 'Отправить заявку'}</Button>\r
            </div>\r
          </Form>\r
        )}\r
      </Card>\r
    </div>\r
  );\r
}\r
`;export{y as n,m as r,b as t};