import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { StepsProjectDemo } from './StepsProjectDemo.tsx';
import projectCode from './StepsProjectDemo.tsx?raw';
import { StepsStatusDemo } from './StepsStatusDemo.tsx';
import statusCode from './StepsStatusDemo.tsx?raw';

export const stepsDoc: ComponentDoc = {
  ...getCatalogDoc('steps'),
  title: 'Steps',
  description: 'Показывает текущий этап и порядок прохождения процесса.',
  usage:
    'Добавьте Steps к заявке, настройке или другому процессу с известным порядком этапов. Для просмотра хода процесса достаточно передать текущий этап. Для переходов передайте onChange.',
  primaryProps: ['items', 'current', 'onChange', 'orientation'],
  adapterDescription:
    'StepsAdapter отображает нумерованный список и помечает текущий этап через aria-current="step". Доступные для перехода этапы становятся кнопками.',
  logicDescription:
    'getStepsState рассчитывает номер, статус и возможность активации каждого этапа.',
  notes: [
    'Нумерация current и onChange начинается с 1. В items каждому этапу нужен устойчивый id.',
    'Приложение хранит текущий этап и данные формы. Чтобы потребовать заполнения полей при переходе вперёд, пометьте будущие этапы disabled и меняйте current после успешной проверки.',
    'После перехода переведите фокус к содержимому нового этапа. В примере он переходит на заголовок формы.',
    'Горизонтальный вариант перестраивается в столбик в узком контейнере.',
  ],
  examples: [
    {
      id: 'project',
      title: 'Заявка на проект в три шага',
      description:
        'Нажмите «Далее» с пустыми полями, затем заполните их. Вернитесь на первый этап через Steps или кнопку «Назад» и проверьте, что введённое осталось. Перед отправкой Descriptions показывает введённые данные. Отправка работает внутри демо.',
      demo: <StepsProjectDemo />,
      code: projectCode,
    },
    {
      id: 'status',
      title: 'Статус доставки',
      description: 'Без onChange компонент показывает ход доставки. На этапы нельзя нажать.',
      demo: <StepsStatusDemo />,
      code: statusCode,
    },
  ],
};

export function StepsPage() {
  return <ComponentPage component="steps" doc={stepsDoc} />;
}
