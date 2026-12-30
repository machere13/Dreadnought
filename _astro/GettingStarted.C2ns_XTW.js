import{t as e}from"./DocsShell.BvHlzI2A.js";import{t}from"./jsx-runtime.BzgyUtJl.js";import{t as n}from"./CodeBlock.D-0kCMkd.js";import{n as r,t as i}from"./Documentation.module.CEl5nuqu.js";var a=t(),o={copy:`Копировать`,copied:`Скопировано`,error:`Ошибка копирования`},s=`pnpm install
pnpm build
pnpm docs`,c=`import { Button } from '@dreadnought/ui/react';

export function SaveButton({ onSave }: { onSave: () => void }) {
  return <Button onClick={onSave}>Сохранить</Button>;
}`,l=`import { ButtonAdapter } from '@dreadnought/react/unstyled';
import styles from './SaveButton.module.css';

export function SaveButton({ onSave }: { onSave: () => void }) {
  return <ButtonAdapter className={styles.button} onClick={onSave}>Сохранить</ButtonAdapter>;
}`,u=`import { getButtonState } from '@dreadnought/core';

export function SaveButton({ onSave, disabled = false, loading = false }:
  { onSave: () => void; disabled?: boolean; loading?: boolean }) {
  const state = getButtonState({ disabled, loading });

  return <button type="button" disabled={state.disabled}
    aria-disabled={state.ariaDisabled || undefined}
    aria-busy={state.busy || undefined}
    onClick={() => { if (!state.actionBlocked) onSave(); }}>
    Сохранить
  </button>;
}`;function d(){return(0,a.jsxs)(`article`,{className:i.article,children:[(0,a.jsx)(r,{items:[{label:`Документация`,href:`/Dreadnought/docs/`},{label:`Начало работы`}],"aria-label":`Путь по документации`}),(0,a.jsxs)(`div`,{className:i.pageHeading,children:[(0,a.jsx)(`h1`,{className:i.title,children:`Начало работы`}),(0,a.jsx)(`p`,{className:i.lead,children:`Запустите библиотеку локально и выберите, сколько готового поведения и оформления нужно вашему компоненту.`})]}),(0,a.jsxs)(`section`,{"data-knowledge":!0,className:i.section,"aria-labelledby":`setup`,children:[(0,a.jsx)(`h2`,{id:`setup`,className:i.sectionTitle,children:`Запуск в репозитории`}),(0,a.jsx)(`p`,{className:i.bodyText,children:`Сейчас пакеты связаны внутри монорепозитория. Выполните команды из его корня; это не инструкция по установке опубликованного пакета из реестра.`}),(0,a.jsx)(n,{code:s,language:`sh`,copyLabels:o})]}),(0,a.jsxs)(`section`,{"data-knowledge":!0,className:i.section,"aria-labelledby":`three-layers`,children:[(0,a.jsx)(`h2`,{id:`three-layers`,className:i.sectionTitle,children:`Одна кнопка — три слоя`}),(0,a.jsxs)(`p`,{className:i.bodyText,children:[`Во всех примерах кнопка вызывает один и тот же `,(0,a.jsx)(`code`,{children:`onSave`}),`. Различается то, что библиотека берёт на себя.`]}),(0,a.jsxs)(`div`,{className:i.startExamples,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h3`,{className:i.subheading,children:`Готовый компонент`}),(0,a.jsxs)(`p`,{className:i.bodyText,children:[(0,a.jsx)(`code`,{children:`@dreadnought/ui/react`}),` подключает компонент, стили и стандартную тему. Дополнительный импорт CSS не нужен.`]}),(0,a.jsx)(n,{code:c,language:`tsx`,copyLabels:o})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h3`,{className:i.subheading,children:`Адаптер без оформления`}),(0,a.jsxs)(`p`,{className:i.bodyText,children:[(0,a.jsx)(`code`,{children:`@dreadnought/react/unstyled`}),` сохраняет разметку и поведение; внешний вид задайте своим CSS Module.`]}),(0,a.jsx)(n,{code:l,language:`tsx`,copyLabels:o})]}),(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`h3`,{className:i.subheading,children:`Ядро и своя разметка`}),(0,a.jsxs)(`p`,{className:i.bodyText,children:[(0,a.jsx)(`code`,{children:`@dreadnought/core`}),` вычисляет состояние без зависимости от React. Разметка, обработчик и стили в этом случае остаются вашей ответственностью.`]}),(0,a.jsx)(n,{code:u,language:`tsx`,copyLabels:o})]})]}),(0,a.jsxs)(`p`,{className:i.footnote,children:[`Если нужна собственная разметка именно в React, во втором слое также есть хук `,(0,a.jsx)(`code`,{children:`useButton`}),` из `,(0,a.jsx)(`code`,{children:`@dreadnought/react/logic`}),`. Подробности — в `,(0,a.jsx)(`a`,{href:`/Dreadnought/components/button/`,children:`API Button`}),`. Следующий шаг — `,(0,a.jsx)(`a`,{href:`/Dreadnought/theming/`,children:`Настроить тему`}),`.`]})]})]})}function f(){return(0,a.jsx)(e,{section:`getting-started`,children:(0,a.jsx)(d,{})})}export{d as GettingStarted,f as GettingStartedPage};