import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CampoComponent } from './campo.component';

@Component({
  template: `<app-campo controleId="c-nome" rotulo="Nome"><input id="c-nome" type="text" /></app-campo>`,
})
class HostComponent {}

describe('CampoComponent', () => {
  it('liga o rótulo ao controle e não grava id no elemento host', () => {
    TestBed.configureTestingModule({ declarations: [CampoComponent, HostComponent] });
    const f = TestBed.createComponent(HostComponent);
    f.detectChanges();
    const el: HTMLElement = f.nativeElement;
    const input = el.querySelector('input') as HTMLInputElement;
    expect(el.querySelector('app-campo')!.hasAttribute('id')).toBe(false);
    expect(input.labels!.length).toBe(1);
    expect(input.labels![0].textContent).toContain('Nome');
  });
});
