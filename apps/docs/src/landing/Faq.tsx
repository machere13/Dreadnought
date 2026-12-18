import { Accordion } from '@dreadnought/ui/react';

const questions = [
  {
    id: 'setup',
    question: 'Нужно ли подключать стили отдельно?',
    answer: 'Нет. При импорте готового компонента из @dreadnought/ui/react вместе с ним загружаются стили и стандартная тема.',
  },
  {
    id: 'framework',
    question: 'Можно ли использовать библиотеку без React?',
    answer: 'Да. Ядро работает без фреймворка. Например, оно может рассчитать страницы для таблицы, а разметку и обработчики кнопок вы напишете на своём стеке. Готовые компоненты пока доступны для React.',
  },
  {
    id: 'theme',
    question: 'Как настроить компоненты под свой дизайн?',
    answer: 'Через дизайн-токены можно поменять цвета, отступы и скругления сразу во всей теме. Если нужна своя разметка, используйте адаптеры. Они сохранят логику компонента и управление с клавиатуры.',
  },
  {
    id: 'catalog',
    question: 'Как ИИ узнаёт, какие компоненты доступны?',
    answer: 'Через MCP агент обращается к JSON-каталогу библиотеки. В нём есть имена компонентов, их свойства и примеры кода. Например, для выбора периода агент найдёт DatePicker и параметр для ограничения дат.',
  },
];

export function Faq() {
  return (
    <Accordion className="questions">
      {questions.map(({ id, question, answer }) => (
        <Accordion.Item key={id} value={id} className="question">
          <Accordion.Trigger>{question}</Accordion.Trigger>
          <Accordion.Panel className="answer">
            <div><p>{answer}</p></div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
