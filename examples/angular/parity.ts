import { Component } from '@angular/core';
import { DnButton, DnIcon, DnSwitch, DnLoader } from '@dreadnought/ui/angular';
@Component({
  selector: 'main',
  standalone: true,
  imports: [DnButton, DnIcon, DnSwitch, DnLoader],
  template: `<form class="parity">
    <button dnButton><dn-icon name="search" />Поиск</button>
    <button dnButton iconPosition="end" variant="outlined"><dn-icon name="search" />Поиск</button>
    <button dnButton loading iconPosition="end"><dn-icon name="search" />Поиск</button>
    <button dnButton disabled><dn-icon name="search" />Поиск</button>
    <dn-switch name="alerts" defaultChecked>Уведомления</dn-switch>
    <dn-switch disabled>Архив</dn-switch>
    <dn-loader loading label="Загрузка" showLabel />
  </form>`,
})
export class Parity {}
