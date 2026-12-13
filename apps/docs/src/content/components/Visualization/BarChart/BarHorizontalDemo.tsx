import { BarChart } from '@dreadnought/ui/react';

const categories = [
  { id: 'dev', label: 'Разработка' },
  { id: 'design', label: 'Дизайн' },
  { id: 'docs', label: 'Документация' },
];
const series = [{ id: 'hours', label: 'Трудозатраты', values: { dev: 14, design: 8, docs: 5 } }];

export function BarHorizontalDemo() {
  return (
    <BarChart
      label="Часы по направлениям"
      description="Время на разработку, дизайн и документацию."
      categories={categories}
      minCategorySize={40}
      series={series}
      domain={[0, 20]}
      orientation="horizontal"
      categoryLabel="Направление"
      valueLabel="Время, ч"
      formatValue={(value) => `${value} ч`}
    />
  );
}
