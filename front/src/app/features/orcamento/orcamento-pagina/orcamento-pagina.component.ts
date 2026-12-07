import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, OnDestroy } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

import { ConfigService } from '@core/services/config.service';
import { textoObrigatorio } from '@shared/validators/texto-obrigatorio.validator';
import { AMBIENTES_ORCAMENTO, DadosOrcamento, MAX_BYTES_FOTO, MAX_FOTOS, RespostaOrcamento } from '../orcamento.models';
import { OrcamentoService } from '../orcamento.service';
import { linkWhatsappComTexto, montarMensagemWhatsapp, selecionarFotos, tamanhoLegivel, telefoneBr } from '../orcamento.utils';

export interface FotoEscolhida {
  arquivo: File;
  /** URL local (blob:) para o preview, criada aqui mesmo (por isso confiável); liberada ao remover a foto ou sair da página. */
  url: SafeUrl;
  /** A mesma URL como texto, para liberar com `revokeObjectURL`. */
  blob: string;
  tamanho: string;
}

const MENSAGENS: { [campo: string]: { [erro: string]: string } } = {
  nome: { textoObrigatorio: 'Informe seu nome.', minlength: 'Informe seu nome completo (mínimo de 3 letras).' },
  telefone: { required: 'Informe um telefone ou WhatsApp.', telefoneBr: 'Informe o DDD e o número, por exemplo (11) 91234-5678.' },
  email: { email: 'Informe um e-mail válido, como nome@exemplo.com.' },
  ambiente: { required: 'Escolha o ambiente.' },
  descricao: { textoObrigatorio: 'Conte o que você precisa.', minlength: 'Descreva um pouco mais (mínimo de 10 letras).' },
  aceite: { required: 'Marque a caixa para podermos entrar em contato.' },
};

/**
 * Orçamento online: formulário reativo (nome, telefone, e-mail, ambiente, medidas, descrição), upload de várias fotos com preview e limite,
 * envio ao endpoint do ambiente (simulado se não houver) e a opção de enviar a mesma mensagem pelo WhatsApp.
 */
@Component({
  selector: 'app-orcamento-pagina',
  templateUrl: './orcamento-pagina.component.html',
  styleUrls: ['./orcamento-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrcamentoPaginaComponent implements OnDestroy {
  readonly ambientes = AMBIENTES_ORCAMENTO;
  readonly maxFotos = MAX_FOTOS;
  readonly limiteFoto = tamanhoLegivel(MAX_BYTES_FOTO);

  readonly form = this.fb.group({
    nome: ['', [textoObrigatorio, Validators.minLength(3)]],
    telefone: ['', [Validators.required, telefoneBr]],
    email: ['', [Validators.email]],
    ambiente: ['', [Validators.required]],
    medidas: [''],
    descricao: ['', [textoObrigatorio, Validators.minLength(10)]],
    aceite: [false, [Validators.requiredTrue]],
  });

  fotos: FotoEscolhida[] = [];
  errosFotos: string[] = [];
  enviando = false;
  tentou = false;
  erroEnvio = '';
  resultado: RespostaOrcamento | null = null;
  readonly whatsappContato: string;

  constructor(
    private readonly fb: FormBuilder,
    private readonly servico: OrcamentoService,
    private readonly cdr: ChangeDetectorRef,
    private readonly host: ElementRef<HTMLElement>,
    private readonly sanitizer: DomSanitizer,
    route: ActivatedRoute,
    config: ConfigService,
    @Inject(DOCUMENT) private readonly document: Document
  ) {
    this.whatsappContato = config.site.whatsapp;
    const pedido = (route.snapshot.queryParamMap.get('ambiente') || '').toLowerCase();
    const inicial = this.ambientes.find((a) => a.toLowerCase() === pedido);
    if (inicial) {
      this.form.patchValue({ ambiente: inicial });
    }
  }

  ngOnDestroy(): void {
    this.fotos.forEach((f) => URL.revokeObjectURL(f.blob));
  }

  /** Mensagem do primeiro erro do campo, só depois de o campo ser tocado ou de uma tentativa de envio. */
  erro(campo: string): string {
    const c = this.form.get(campo);
    if (!c || !c.errors || !(c.touched || this.tentou)) {
      return '';
    }
    const chave = Object.keys(c.errors)[0];
    return (MENSAGENS[campo] && MENSAGENS[campo][chave]) || 'Valor inválido.';
  }

  /** Ids da ajuda e do erro do campo, lidos pelo leitor de tela junto com o rótulo. */
  descrito(campo: string, id: string, comAjuda = false): string | null {
    const ids = [comAjuda ? id + '-ajuda' : '', this.erro(campo) ? id + '-erro' : ''].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  }

  get dados(): DadosOrcamento {
    const v = this.form.value;
    return { nome: v.nome, telefone: v.telefone, email: v.email || '', ambiente: v.ambiente, medidas: v.medidas || '', descricao: v.descricao };
  }

  get whatsappHref(): string {
    return linkWhatsappComTexto(this.whatsappContato, montarMensagemWhatsapp(this.dados, this.fotos.length));
  }

  escolherFotos(entrada: HTMLInputElement): void {
    const novas = Array.from(entrada.files || []);
    const { aceitas, erros } = selecionarFotos(this.fotos.length, novas);
    this.errosFotos = erros;
    aceitas.forEach((arquivo) => {
      const blob = URL.createObjectURL(arquivo);
      this.fotos.push({ arquivo, blob, url: this.sanitizer.bypassSecurityTrustUrl(blob), tamanho: tamanhoLegivel(arquivo.size) });
    });
    entrada.value = '';
    this.cdr.markForCheck();
  }

  removerFoto(indice: number): void {
    const [removida] = this.fotos.splice(indice, 1);
    if (removida) {
      URL.revokeObjectURL(removida.blob);
    }
    this.errosFotos = [];
    this.cdr.markForCheck();
  }

  enviar(): void {
    if (this.enviando || !this.validar(true)) {
      return;
    }
    this.enviando = true;
    this.erroEnvio = '';
    // `validar` já rodou detectChanges dentro do clique: sem isto o rótulo "Enviando…" não aparece
    this.cdr.markForCheck();
    this.servico
      .enviar(
        this.dados,
        this.fotos.map((f) => f.arquivo)
      )
      .subscribe(
        (r) => {
          this.enviando = false;
          this.resultado = r;
          this.cdr.markForCheck();
          this.focarTopo();
        },
        (e) => {
          this.enviando = false;
          this.erroEnvio = (e && e.mensagem) || 'Não foi possível enviar agora. Tente de novo ou fale com a gente pelo WhatsApp.';
          this.cdr.markForCheck();
        }
      );
  }

  /** Valida o formulário e abre a conversa do WhatsApp com a mensagem montada; o aceite de contato só vale para o envio por formulário. */
  enviarWhatsapp(): void {
    if (!this.validar(false)) {
      return;
    }
    const href = this.whatsappHref;
    if (href && this.document.defaultView) {
      this.document.defaultView.open(href, '_blank', 'noopener');
    }
  }

  novoPedido(): void {
    this.fotos.forEach((f) => URL.revokeObjectURL(f.blob));
    this.fotos = [];
    this.errosFotos = [];
    this.resultado = null;
    this.tentou = false;
    this.form.reset({ nome: '', telefone: '', email: '', ambiente: '', medidas: '', descricao: '', aceite: false });
    this.cdr.markForCheck();
  }

  /** Marca os erros e leva o foco ao primeiro campo inválido. `comAceite` inclui a caixa de consentimento. */
  private validar(comAceite: boolean): boolean {
    this.tentou = true;
    this.form.markAllAsTouched();
    const invalidos = Object.keys(this.form.controls).filter((k) => (comAceite || k !== 'aceite') && this.form.get(k)!.invalid);
    this.cdr.detectChanges();
    if (invalidos.length) {
      const el = this.host.nativeElement.querySelector<HTMLElement>('#orc-' + invalidos[0]);
      if (el) {
        el.focus();
      }
      return false;
    }
    return true;
  }

  private focarTopo(): void {
    this.cdr.detectChanges();
    const el = this.host.nativeElement.querySelector<HTMLElement>('#orc-resultado');
    if (el) {
      el.focus();
    }
  }
}
