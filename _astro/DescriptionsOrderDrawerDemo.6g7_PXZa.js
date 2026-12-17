import{i as e,t}from"./react.DB-4Zxce.js";import{t as n}from"./jsx-runtime.BzgyUtJl.js";import{n as r}from"./SelectionMark.BS-7_h0W.js";import{t as i}from"./Button.COqypZuO.js";import{t as a}from"./Descriptions.CqwgEgYh.js";import{t as o}from"./Badge.CgWBjV_h.js";import{t as s}from"./Drawer.BtTU7opH.js";function c({items:e,reverse:t=!1}){return t?[...e].reverse():e}var l=n();function u({items:e,reverse:t,...n}){return e.length===0?null:(0,l.jsx)(`ol`,{...n,role:`list`,"data-ui":`timeline`,children:c({items:e,reverse:t}).map(({id:e,title:t,timestamp:n,description:r,marker:i})=>(0,l.jsxs)(`li`,{"data-slot":`event`,children:[(0,l.jsx)(`span`,{"data-slot":`marker`,"aria-hidden":`true`,children:i??(0,l.jsx)(`span`,{"data-slot":`dot`})}),(0,l.jsxs)(`div`,{"data-slot":`content`,children:[(0,l.jsx)(`div`,{"data-slot":`title`,children:t}),n&&(0,l.jsx)(`time`,{"data-slot":`time`,dateTime:n.dateTime,children:n.label}),r!=null&&r!==!1&&(0,l.jsx)(`div`,{"data-slot":`description`,children:r})]})]},e))})}var d={root:`_root_7h955_3`};function f({className:e,...t}){return(0,l.jsx)(u,{...t,className:[d.root,e].filter(Boolean).join(` `)})}var p=e(t(),1);function m(){let e=(0,p.useId)(),t=(0,p.useId)();return(0,l.jsx)(s,{"aria-labelledby":e,size:`36rem`,mountPolicy:`unmount`,content:({close:n})=>(0,l.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,l.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,gap:8},children:[(0,l.jsx)(`h4`,{id:e,style:{margin:0},children:`Заказ №1042`}),(0,l.jsx)(i,{size:`compact`,variant:`outlined`,onClick:n,children:`Закрыть`})]}),(0,l.jsx)(a,{"aria-label":`Детали заказа`,columns:2,layout:`vertical`,bordered:!0,items:[{id:`status`,label:`Статус`,value:(0,l.jsx)(o,{appearance:`outline`,children:`В доставке`})},{id:`total`,label:`К оплате`,value:`4 890 ₽`},{id:`customer`,label:`Получатель`,value:`Анна Волкова`},{id:`comment`,label:`Комментарий`,value:null},{id:`address`,label:`Адрес доставки`,value:`Пермь, ул. Ленина, 50`,span:`full`}]}),(0,l.jsxs)(`section`,{"aria-labelledby":t,style:{display:`grid`,gap:12},children:[(0,l.jsx)(`h5`,{id:t,style:{margin:0},children:`История заказа`}),(0,l.jsx)(f,{"aria-labelledby":t,items:[{id:`created`,title:`Заказ создан`,timestamp:{dateTime:`2026-09-17T10:34:00+05:00`,label:`17 сентября, 10:34`}},{id:`paid`,title:`Заказ оплачен`,timestamp:{dateTime:`2026-09-17T10:36:00+05:00`,label:`17 сентября, 10:36`},marker:(0,l.jsx)(r,{name:`check-circle`})},{id:`sent`,title:`Передан в доставку`,timestamp:{dateTime:`2026-09-17T14:10:00+05:00`,label:`17 сентября, 14:10`},description:`Курьер забрал заказ со склада.`}]})]})]}),children:e=>(0,l.jsx)(i,{...e,children:`Открыть заказ №1042`})})}var h=`import { useId } from 'react';\r
import { Badge, Button, Descriptions, Drawer, Icon, Timeline } from '@dreadnought/ui/react';\r
\r
export function DescriptionsOrderDrawerDemo() {\r
  const titleId = useId();\r
  const historyId = useId();\r
\r
  return (\r
    <Drawer\r
      aria-labelledby={titleId}\r
      size="36rem"\r
      mountPolicy="unmount"\r
      content={({ close }) => (\r
        <div style={{ display: 'grid', gap: 16 }}>\r
          <div\r
            style={{\r
              display: 'flex',\r
              justifyContent: 'space-between',\r
              alignItems: 'center',\r
              gap: 8,\r
            }}\r
          >\r
            <h4 id={titleId} style={{ margin: 0 }}>\r
              Заказ №1042\r
            </h4>\r
            <Button size="compact" variant="outlined" onClick={close}>\r
              Закрыть\r
            </Button>\r
          </div>\r
          <Descriptions\r
            aria-label="Детали заказа"\r
            columns={2}\r
            layout="vertical"\r
            bordered\r
            items={[\r
              {\r
                id: 'status',\r
                label: 'Статус',\r
                value: <Badge appearance="outline">В доставке</Badge>,\r
              },\r
              { id: 'total', label: 'К оплате', value: '4 890 ₽' },\r
              { id: 'customer', label: 'Получатель', value: 'Анна Волкова' },\r
              { id: 'comment', label: 'Комментарий', value: null },\r
              {\r
                id: 'address',\r
                label: 'Адрес доставки',\r
                value: 'Пермь, ул. Ленина, 50',\r
                span: 'full',\r
              },\r
            ]}\r
          />\r
          <section aria-labelledby={historyId} style={{ display: 'grid', gap: 12 }}>\r
            <h5 id={historyId} style={{ margin: 0 }}>\r
              История заказа\r
            </h5>\r
            <Timeline\r
              aria-labelledby={historyId}\r
              items={[\r
                {\r
                  id: 'created',\r
                  title: 'Заказ создан',\r
                  timestamp: { dateTime: '2026-09-17T10:34:00+05:00', label: '17 сентября, 10:34' },\r
                },\r
                {\r
                  id: 'paid',\r
                  title: 'Заказ оплачен',\r
                  timestamp: { dateTime: '2026-09-17T10:36:00+05:00', label: '17 сентября, 10:36' },\r
                  marker: <Icon name="check-circle" />,\r
                },\r
                {\r
                  id: 'sent',\r
                  title: 'Передан в доставку',\r
                  timestamp: { dateTime: '2026-09-17T14:10:00+05:00', label: '17 сентября, 14:10' },\r
                  description: 'Курьер забрал заказ со склада.',\r
                },\r
              ]}\r
            />\r
          </section>\r
        </div>\r
      )}\r
    >\r
      {(trigger) => <Button {...trigger}>Открыть заказ №1042</Button>}\r
    </Drawer>\r
  );\r
}\r
`;export{m as n,h as t};