import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from '@env/environment';

if (environment.production) {
  enableProdMode();
}

/** O máximo que o Angular espera pelas fontes e pela primeira pintura antes de subir. */
const ESPERA_MAXIMA_MS = 1500;

/** O pouco que usamos da FontFaceSet (`document.fonts`), que nem todo navegador tem. */
interface FontesDocumento {
  fonts?: Iterable<{ load(): Promise<unknown> }>;
}

/** Resolve quando a primeira pintura com conteúdo (FCP) já aconteceu, ou logo, se o navegador não informa as pinturas. */
function primeiraPintura(): Promise<void> {
  return new Promise<void>((pronto) => {
    if (typeof PerformanceObserver === 'undefined' || !(PerformanceObserver.supportedEntryTypes || []).includes('paint')) {
      requestAnimationFrame(() => requestAnimationFrame(() => pronto()));
      return;
    }
    const observador = new PerformanceObserver((lista) => {
      if (lista.getEntries().some((e) => e.name === 'first-contentful-paint')) {
        observador.disconnect();
        // a entrada do LCP da mesma pintura é entregue junto: um ciclo a mais e ela já foi registrada
        setTimeout(pronto);
      }
    });
    observador.observe({ type: 'paint', buffered: true });
  });
}

/**
 * Espera as fontes da página (as do @font-face do index.html, que já vêm com preload) e a primeira pintura do HTML
 * pré-renderizado.
 *
 * Sem hydration (Angular 11), o Angular recria todo o DOM ao subir. Se o título do HTML some antes de a pintura dele ser
 * registrada, o navegador o descarta, e o LCP passa a ser o título recriado, que só aparece quando todo o JS termina.
 * Subindo depois, o título do HTML já contou como LCP, com a fonte final, e o recriado (do mesmo tamanho) não conta de novo.
 */
function depoisDaPrimeiraPintura(): Promise<void> {
  const fontes = (document as unknown as FontesDocumento).fonts;
  const carregadas: Promise<unknown> = fontes ? Promise.all(Array.from(fontes, (f) => f.load().catch(() => undefined))) : Promise.resolve();
  const pintura = carregadas.then(primeiraPintura);
  // em aba de fundo não há pintura: o limite garante que o site sobe mesmo assim
  const limite = new Promise<void>((pronto) => setTimeout(pronto, ESPERA_MAXIMA_MS));
  return Promise.race([pintura, limite]);
}

depoisDaPrimeiraPintura()
  .then(() => platformBrowserDynamic().bootstrapModule(AppModule))
  .catch((err) => console.error(err));
