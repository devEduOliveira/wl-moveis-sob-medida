import { environment } from '@env/environment';
import { ConfigService } from './config.service';

describe('ConfigService', () => {
  it('expõe só o que o environment diz', () => {
    const config = new ConfigService();
    expect(config.apiUrl).toBe(environment.apiUrl);
    expect(config.autenticacaoObrigatoria).toBe(environment.autenticacaoObrigatoria);
  });
});
