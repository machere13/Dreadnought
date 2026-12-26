import { Button, Icon, Switch, Loader } from '@dreadnought/ui/react';
export function Parity() {
  return (
    <form className="parity">
      <Button icon={<Icon name="search" />}>Поиск</Button>
      <Button iconPosition="end" variant="outlined" icon={<Icon name="search" />}>
        Поиск
      </Button>
      <Button loading iconPosition="end" icon={<Icon name="search" />}>
        Поиск
      </Button>
      <Button disabled icon={<Icon name="search" />}>
        Поиск
      </Button>
      <Switch name="alerts" defaultChecked>
        Уведомления
      </Switch>
      <Switch disabled>Архив</Switch>
      <Loader loading label="Загрузка" showLabel />
    </form>
  );
}
