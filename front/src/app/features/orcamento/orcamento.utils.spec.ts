import { FormControl } from '@angular/forms';

import { MAX_BYTES_FOTO, MAX_FOTOS } from './orcamento.models';
import { linkWhatsappComTexto, montarMensagemWhatsapp, selecionarFotos, tamanhoLegivel, telefoneBr } from './orcamento.utils';

const arquivo = (nome: string, tipo: string, tamanho = 1000): File => new File([new Uint8Array(tamanho)], nome, { type: tipo });
const dados = { nome: ' Maria Silva ', telefone: '(11) 91234-5678', email: '', ambiente: 'Cozinha', medidas: '', descricao: ' Armários até o teto ' };

describe('telefoneBr', () => {
  it('aceita 10 ou 11 dígitos, com ou sem máscara', () => {
    ['11912345678', '(11) 91234-5678', '(11) 3123-4567', '1131234567'].forEach((v) => expect(telefoneBr(new FormControl(v))).toBeNull());
  });

  it('recusa curto, longo e vazio', () => {
    ['123', '119123456', '119123456789', ''].forEach((v) => expect(telefoneBr(new FormControl(v))).toEqual({ telefoneBr: true }));
  });
});

describe('tamanhoLegivel', () => {
  it('mostra KB abaixo de 1 MB e MB com vírgula a partir dele', () => {
    expect(tamanhoLegivel(2048)).toBe('2 KB');
    expect(tamanhoLegivel(10)).toBe('1 KB');
    expect(tamanhoLegivel(5 * 1024 * 1024)).toBe('5,0 MB');
    expect(tamanhoLegivel(1.5 * 1024 * 1024)).toBe('1,5 MB');
  });
});

describe('selecionarFotos', () => {
  it('aceita JPG, PNG e WebP dentro do limite', () => {
    const r = selecionarFotos(0, [arquivo('a.jpg', 'image/jpeg'), arquivo('b.png', 'image/png'), arquivo('c.webp', 'image/webp')]);
    expect(r.aceitas.length).toBe(3);
    expect(r.erros).toEqual([]);
  });

  it('recusa o que não é foto, com a mensagem do arquivo', () => {
    const r = selecionarFotos(0, [arquivo('nota.pdf', 'application/pdf')]);
    expect(r.aceitas).toEqual([]);
    expect(r.erros).toEqual(['"nota.pdf" não é uma foto JPG, PNG ou WebP.']);
  });

  it('recusa foto acima do limite e aceita a que tem exatamente o limite', () => {
    const r = selecionarFotos(0, [arquivo('grande.jpg', 'image/jpeg', MAX_BYTES_FOTO + 1), arquivo('limite.jpg', 'image/jpeg', MAX_BYTES_FOTO)]);
    expect(r.aceitas.map((f) => f.name)).toEqual(['limite.jpg']);
    expect(r.erros.length).toBe(1);
    expect(r.erros[0]).toContain('"grande.jpg" tem 5,0 MB');
    expect(r.erros[0]).toContain('o limite é 5,0 MB');
  });

  it('respeita o máximo de fotos contando as que já estão na lista', () => {
    const novas = [arquivo('1.jpg', 'image/jpeg'), arquivo('2.jpg', 'image/jpeg'), arquivo('3.jpg', 'image/jpeg')];
    const r = selecionarFotos(MAX_FOTOS - 2, novas);
    expect(r.aceitas.length).toBe(2);
    expect(r.erros).toEqual([`"3.jpg" ficou de fora: o máximo é de ${MAX_FOTOS} fotos.`]);
    expect(selecionarFotos(MAX_FOTOS, novas).aceitas.length).toBe(0);
  });
});

describe('montarMensagemWhatsapp', () => {
  it('monta a mensagem com os dados, sem e-mail nem medidas quando vazios', () => {
    expect(montarMensagemWhatsapp(dados, 0)).toBe(
      [
        'Olá! Gostaria de pedir um orçamento de móveis sob medida.',
        '',
        'Nome: Maria Silva',
        'Telefone: (11) 91234-5678',
        'Ambiente: Cozinha',
        '',
        'O que preciso: Armários até o teto',
      ].join('\n')
    );
  });

  it('inclui e-mail, medidas e a quantidade de fotos (singular e plural)', () => {
    const m = montarMensagemWhatsapp({ ...dados, email: 'a@b.com', medidas: '3 x 2 m' }, 1);
    expect(m).toContain('E-mail: a@b.com');
    expect(m).toContain('Medidas aproximadas: 3 x 2 m');
    expect(m).toContain('Tenho 1 foto do local');
    expect(montarMensagemWhatsapp(dados, 3)).toContain('Tenho 3 fotos do local');
  });
});

describe('linkWhatsappComTexto', () => {
  it('usa o número com 55 e codifica o texto', () => {
    expect(linkWhatsappComTexto('https://wa.me/5511900000000', 'Olá & tchau\nlinha')).toBe('https://wa.me/5511900000000?text=Ol%C3%A1%20%26%20tchau%0Alinha');
    expect(linkWhatsappComTexto('(11) 90000-0000', 'x')).toBe('https://wa.me/5511900000000?text=x');
  });

  it('devolve vazio sem número', () => {
    expect(linkWhatsappComTexto('', 'x')).toBe('');
  });
});
