import {
  afterNextRender,
  DestroyRef,
  booleanAttribute,
  computed,
  Directive,
  ElementRef,
  inject,
  input,
  output,
} from '@angular/core';
import { getButtonState } from '@dreadnought/core';

@Directive({
  selector: 'button[dnButtonAdapter],a[dnButtonAdapter]',
  host: {
    'data-ui': 'button',
    '[attr.data-icon-position]': 'iconPosition()',
    '[attr.type]': 'link ? null : type()',
    '[attr.disabled]': "!link && state().disabled ? '' : null",
    '[attr.href]': 'link && !state().actionBlocked ? href() : null',
    '[attr.role]': "link && state().actionBlocked ? 'link' : null",
    '[attr.tabindex]': 'link && state().actionBlocked ? (loading() ? 0 : -1) : tabIndex()',
    '[attr.aria-disabled]': '(link ? state().actionBlocked : state().ariaDisabled) || null',
    '[attr.aria-busy]': 'state().busy || null',
    '[attr.data-loading]': "state().busy ? '' : null",
    '(click)': 'activate($event)',
  },
})
export class DnButtonAdapter {
  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;
  protected readonly link = this.element.tagName.toLowerCase() === 'a';
  readonly iconPosition = input<'start' | 'end'>('start');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const guard = (event: Event) => {
        if (!this.state().actionBlocked) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      };
      this.element.addEventListener('click', guard, true);
      destroy.onDestroy(() => this.element.removeEventListener('click', guard, true));
    });
  }
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly href = input<string>();
  readonly tabIndex = input<number | string | null>(null, { alias: 'tabindex' });
  readonly dnActivate = output<MouseEvent>();
  protected readonly state = computed(() =>
    getButtonState({ disabled: this.disabled(), loading: this.loading() }),
  );

  protected activate(event: MouseEvent) {
    if (this.state().actionBlocked) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.dnActivate.emit(event);
  }
}
