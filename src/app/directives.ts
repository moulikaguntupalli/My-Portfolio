import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Staggered scroll-reveal: adds .in when visible, .done after the entrance finishes. */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal', '[style.--i]': 'appReveal()' },
})
export class Reveal {
  appReveal = input(0, { transform: (v: unknown) => Number(v) || 0 });
  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const show = () => {
        el.classList.add('in');
        setTimeout(() => el.classList.add('done'), 1300);
      };
      if (typeof IntersectionObserver === 'undefined') return show();
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) { show(); io.disconnect(); }
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}

@Directive({ selector: '[appAutoFocus]' })
export class AutoFocus {
  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    afterNextRender(() => el.focus());
  }
}
