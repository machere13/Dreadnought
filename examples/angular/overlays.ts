import { Component } from '@angular/core';
import {
  DnTooltip,
  DnPopover,
  DnPopconfirm,
  DnMenu,
  DnDropdown,
  DnModal,
  DnDrawer,
  DnCommandPalette,
  DnFloatingPanel,
  DnSlider,
  DnButton,
} from '@dreadnought/ui/angular';
import { actions } from '../queue/actions';
@Component({
  selector: 'main',
  imports: [
    DnTooltip,
    DnPopover,
    DnPopconfirm,
    DnMenu,
    DnDropdown,
    DnModal,
    DnDrawer,
    DnCommandPalette,
    DnFloatingPanel,
    DnSlider,
    DnButton,
  ],
  template: `
    <section class="controls">
      <h1>Проект</h1>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <dn-tooltip label="Срок" description="До пятницы" />
        <dn-popover label="Детали">Обновлено вчера</dn-popover>
        <dn-dropdown
          label="Действия"
          [items]="actions"
          [value]="current"
          (selectItem)="current = $event"
        />
      </div>
      <dn-menu label="Проект" [items]="actions" [value]="current" (selectItem)="current = $event" />
      <div>
        Готовность {{ level }}%<dn-slider
          label="Готовность"
          [value]="level"
          (valueChange)="level = $event"
        />
      </div>
      @for (name of names; track name) {
        <button dnButton (click)="active = name">{{ name }}</button>
      }
      <dn-popconfirm label="Сбросить" title="Сбросить прогресс?" (confirm)="level = 0" />
      <dn-modal title="Проверка" [open]="active === 'Проверка'" (openChange)="active = ''"
        ><button dnButton (click)="nested = true">Подробности</button
        ><dn-drawer title="Подробности" [open]="nested" (openChange)="nested = false"
          >Готовность {{ level }}%</dn-drawer
        ></dn-modal
      >
      <dn-drawer title="Сводка" [open]="active === 'Сводка'" (openChange)="active = ''"
        >Готовность {{ level }}%</dn-drawer
      >
      <dn-command-palette
        title="Команды"
        [open]="active === 'Команды'"
        [items]="actions"
        (selectItem)="current = $event"
        (openChange)="active = ''"
      />
      <dn-floating-panel title="Помощь" [open]="active === 'Помощь'" (openChange)="active = ''"
        >Перетащите панель за заголовок</dn-floating-panel
      >
    </section>
  `,
})
export class Overlays {
  readonly actions = actions;
  readonly names = ['Проверка', 'Сводка', 'Команды', 'Помощь'];
  current = 'edit';
  level = 25;
  active = '';
  nested = false;
}
