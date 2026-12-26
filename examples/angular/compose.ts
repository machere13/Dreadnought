import {
  DnDatePicker,
  DnTimePicker,
  DnUpload,
  DnMarkdownPreview,
  DnMarkdownEditor,
} from '@dreadnought/ui/angular';
import { note, simulateUpload } from '../queue/compose';
import { Component } from '@angular/core';
@Component({
  selector: 'main',
  imports: [DnDatePicker, DnTimePicker, DnUpload, DnMarkdownPreview, DnMarkdownEditor],
  template: `<article class="access">
    <h1>Планирование встречи</h1>
    <div class="accessFields">
      <div>
        <h2>Дата</h2>
        <dn-date-picker label="Дата" [(value)]="day" />
      </div>
      <div>
        <h2>Время</h2>
        <dn-time-picker label="Время" [minuteStep]="15" [(value)]="time" />
      </div>
    </div>
    <h2>Материалы</h2>
    <dn-upload label="Прикрепить PDF" accept=".pdf" multiple [request]="simulateUpload" />
    <h2>Повестка</h2>
    <dn-markdown-editor label="Повестка" [(value)]="text" />
    <h2>В приглашении</h2>
    <dn-markdown-preview [source]="text" />
  </article>`,
})
export class Compose {
  day = '2028-02-29';
  time = '09:30:00';
  text = note;
  simulateUpload = simulateUpload;
}
