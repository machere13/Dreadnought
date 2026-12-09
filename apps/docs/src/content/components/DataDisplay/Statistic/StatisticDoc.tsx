import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { StatisticShopDemo } from './StatisticShopDemo.tsx';
import shopCode from './StatisticShopDemo.tsx?raw';

export const statisticDoc: ComponentDoc = {
  ...getCatalogDoc('statistic'),
  title: 'Statistic',
  description: 'Показывает числовой показатель и его изменение за период.',
  usage:
    'Используйте Statistic для сводных чисел на дашборде. Несколько показателей можно разместить над графиком, который раскрывает динамику по дням.',
  primaryProps: [
    'label',
    'value',
    'formatOptions',
    'locale',
    'unit',
    'change',
    'emptyText',
    'variant',
  ],
  adapterDescription:
    'StatisticAdapter связывает название, значение и изменение в нативном списке описаний.',
  logicDescription:
    'getStatisticState форматирует значения через Intl.NumberFormat и определяет направление изменения.',
  notes: [
    'Передавайте числовое значение. Для валюты, единиц и точности используйте formatOptions из Intl.NumberFormat.',
    'Для процентов передавайте долю. Например, change.value = 0.125 в формате percent означает +12,5%.',
    'Используйте change.tone, когда снижение показателя считается улучшением, например для времени ответа.',
    'При отсутствующем значении отображается emptyText. Ноль остаётся числом.',
  ],
  examples: [
    {
      id: 'shop',
      title: 'Выручка и заказы интернет-магазина',
      description:
        'Сводные показатели рассчитаны по данным двух недель. На графике можно сравнить выручку по дням, а над ним видны итоговая выручка, число заказов и средний чек.',
      demo: <StatisticShopDemo />,
      code: shopCode,
    },
  ],
};

export function StatisticPage() {
  return <ComponentPage component="statistic" doc={statisticDoc} />;
}
