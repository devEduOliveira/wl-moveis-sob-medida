import { AfterViewInit, Directive, ElementRef } from '@angular/core';

/** Dá foco ao elemento quando ele aparece: `<input appAutofoco>`. */
@Directive({ selector: '[appAutofoco]' })
export class AutofocoDirective implements AfterViewInit {
  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    this.el.nativeElement.focus();
  }
}
