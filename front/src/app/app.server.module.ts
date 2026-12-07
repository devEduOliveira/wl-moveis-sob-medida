import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';

import { AppComponent } from './app.component';
import { AppModule } from './app.module';
import { AssetsServidorInterceptor } from './core/interceptors/assets-servidor.interceptor';

/** Módulo raiz usado só no servidor (prerender). */
@NgModule({
  imports: [AppModule, ServerModule],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AssetsServidorInterceptor, multi: true }],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
