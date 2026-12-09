import { LineChart, Statistic } from '@dreadnought/ui/react';

type DailySales = { revenue: number; orders: number };

const currentWeek: DailySales[] = [
  { revenue: 45000, orders: 30 },
  { revenue: 48000, orders: 32 },
  { revenue: 42000, orders: 28 },
  { revenue: 54000, orders: 36 },
  { revenue: 56000, orders: 39 },
  { revenue: 59000, orders: 39 },
  { revenue: 61000, orders: 41 },
];
const previousWeek: DailySales[] = [
  { revenue: 39000, orders: 23 },
  { revenue: 46000, orders: 27 },
  { revenue: 40000, orders: 24 },
  { revenue: 49000, orders: 29 },
  { revenue: 53000, orders: 30 },
  { revenue: 50000, orders: 30 },
  { revenue: 55000, orders: 33 },
];

const locale = 'ru-RU';
const currency: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
};
const percent: Intl.NumberFormatOptions = { style: 'percent', maximumFractionDigits: 1 };
const formatRevenue = new Intl.NumberFormat(locale, { ...currency, notation: 'compact' }).format;
const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function aggregate(week: DailySales[]) {
  const revenue = week.reduce((total, day) => total + day.revenue, 0);
  const orders = week.reduce((total, day) => total + day.orders, 0);
  return { revenue, orders, average: orders ? revenue / orders : null };
}

function compare(value: number | null, previous: number | null) {
  return {
    value: value !== null && previous ? (value - previous) / previous : null,
    formatOptions: percent,
    label: 'к прошлой неделе',
  };
}

const current = aggregate(currentWeek);
const previous = aggregate(previousWeek);
const series = [
  {
    id: 'previous',
    label: 'Прошлая неделя',
    data: previousWeek.map(({ revenue }, index) => ({ x: index + 1, y: revenue })),
  },
  {
    id: 'current',
    label: 'Эта неделя',
    data: currentWeek.map(({ revenue }, index) => ({ x: index + 1, y: revenue })),
  },
];

export function StatisticShopDemo() {
  return (
    <div style={{ display: 'grid', gap: 16, minWidth: 0 }}>
      <div
        role="group"
        aria-label="Сводка магазина за неделю"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 12rem), 1fr))',
          gap: 12,
        }}
      >
        <Statistic
          label="Выручка"
          value={current.revenue}
          locale={locale}
          formatOptions={currency}
          change={compare(current.revenue, previous.revenue)}
        />
        <Statistic
          label="Заказы"
          value={current.orders}
          locale={locale}
          unit="шт."
          change={compare(current.orders, previous.orders)}
        />
        <Statistic
          label="Средний чек"
          value={current.average}
          locale={locale}
          formatOptions={currency}
          change={compare(current.average, previous.average)}
        />
      </div>
      <LineChart
        label="Выручка по дням"
        description="Сравнение двух недель по одинаковым дням."
        series={series}
        xDomain={[1, 7]}
        yDomain={[0, 70000]}
        xLabel="День недели"
        yLabel="Выручка"
        formatX={(day) => dayNames[day - 1] ?? ''}
        formatY={formatRevenue}
        zoom={false}
      />
    </div>
  );
}
