import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AutofocoDirective } from './autofoco.directive';

@Component({ template: '<input id="a"><input id="b" appAutofoco>' })
class HospedeComponent {}

describe('AutofocoDirective', () => {
  it('dá foco ao elemento marcado quando ele aparece', () => {
    TestBed.configureTestingModule({ declarations: [HospedeComponent, AutofocoDirective] });
    const f = TestBed.createComponent(HospedeComponent);
    document.body.appendChild(f.nativeElement);
    f.detectChanges();
    expect((document.activeElement as HTMLElement).id).toBe('b');
    f.nativeElement.remove();
  });
});
