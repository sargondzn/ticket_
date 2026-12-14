// Tela do ingresso (#/ingresso), de cima para baixo (01-spec-funcional.md §2.1).
import { getImagemURL, getEstado, setEstado } from '../store.js';
import { esc, dataCurta, dataHora, moeda, celular, assentos, totalIngressos } from '../lib/formato.js';
import * as ic from './icones.js';
import { montarValidacao } from './validacao.js';
import { mostrarInstrucoes } from './instrucoes.js';

const linha = (rotulo, valor) =>
  `<div class="linha"><span>${esc(rotulo)}</span><span class="linha__valor">${esc(valor)}</span></div>`;

function html(t) {
  const { filme, sessao, pedido } = t;
  const tipos = t.ingressos
    .map((i) => `<li><span>${i.quantidade}x</span><span class="etiqueta">${esc(i.tipo)}</span></li>`)
    .join('');

  return `
  <header class="topo">
    <button class="topo__voltar" aria-label="Voltar">${ic.voltar(26)}</button>
    <h1 class="topo__titulo">Código de Busca <b>${esc(t.codigoBusca)}</b></h1>
  </header>
  <p class="subtitulo">Apresente este ingresso na bilheteria.</p>

  <article class="ticket">
    <div class="hero">
      <div class="hero__marca">${ic.logo()}<span class="demo">DEMO</span></div>
      <p class="hero__cinema">${esc(t.cinema)}</p>
      <h2 class="hero__filme">${esc(filme.titulo)}</h2>
      <div class="selos">
        <span class="selo selo--ci" data-ci="${esc(filme.classificacao)}">${esc(filme.classificacao)}</span>
        <span class="selo">${esc(filme.origem)}</span>
        <span class="selo">${esc(filme.formato)}</span>
        ${filme.salasEspeciais.map((s) => `<span class="selo">${esc(s)}</span>`).join('')}
      </div>
    </div>

    <div class="bloco">
      <div class="bloco__linha">
        <div><span class="rotulo">Sessão</span><strong>${esc(dataCurta(sessao.data))}</strong></div>
        <div><span class="rotulo">&nbsp;</span><strong>${esc(sessao.horario)}</strong></div>
      </div>
      <hr />
      <div class="bloco__linha">
        <div><span class="rotulo">Sala</span><strong>${esc(sessao.sala)}</strong></div>
        <div><span class="rotulo">Assento(s)</span><strong>${esc(assentos(sessao.assentos))}</strong></div>
      </div>
    </div>

    <div class="junta"></div>

    <div class="canhoto">
      <div><span class="rotulo">Ingresso(s)</span><strong>${totalIngressos(t.ingressos)}</strong></div>
      <div><span class="rotulo">Tipo(s) de ingresso(s)</span><ul class="tipos">${tipos}</ul></div>
    </div>
  </article>

  <section class="cartao">
    <button class="cartao__cabeca" aria-expanded="false" aria-controls="detalhes">
      ${ic.lista(28)}<span>Detalhes do Pedido</span><span class="cartao__seta">${ic.seta(28)}</span>
    </button>
    <div class="cartao__corpo" id="detalhes" hidden>
      <div class="linha">
        <span>Código de busca</span>
        <span class="codigo">${esc(t.codigoBusca)}<button class="copiar" aria-label="Copiar código">${ic.copiar(22)}</button></span>
      </div>
      <p class="ajuda">Utilize esse código para retirar seu ingresso na bilheteria e/ou para abrir chamados no SAC.</p>
      ${linha('Data da compra', dataHora(pedido.dataCompra))}
      ${linha('N° do Pedido', t.numeroPedido)}
      <hr />
      <h3 class="cartao__secao">${ic.usuario(26)}<span>Cliente</span></h3>
      ${linha('Nome', pedido.clienteNome)}
      ${linha('Celular', celular(pedido.clienteCelular))}
      <hr />
      <div class="linha linha--taxa"><span>Total taxa</span><span>${moeda(pedido.totalTaxa)}</span></div>
      <div class="linha linha--total"><span>Valor Total</span><span>${moeda(pedido.valorTotal)}</span></div>
      <hr />
      <p class="politica">${esc(pedido.textoPolitica)}</p>
    </div>
  </section>

  <nav class="links">
    <button>${ic.documento(22)}<span>Políticas de troca e cancelamento</span></button>
    <button>${ic.telefone(22)}<span>Central de Ajuda</span></button>
  </nav>`;
}

export function renderIngresso(raiz, ticket) {
  raiz.innerHTML = html(ticket);
  raiz.className = 'tela-ingresso';

  let urlFundo = null;
  getImagemURL(ticket.filme.imagemId)
    .then((url) => {
      urlFundo = url;
      if (url) raiz.querySelector('.hero')?.style.setProperty('--fundo', `url("${url}")`);
    })
    .catch(() => {});

  const validacao = montarValidacao(raiz.querySelector('.junta'), {
    validadoEm: getEstado().validadoEm,
    aoConfirmar: (tDeslize) => setEstado({ validadoEm: tDeslize.toISOString() }),
  });
  const fecharInstrucoes = mostrarInstrucoes(); // abre por cima, a menos que "Não mostrar novamente" esteja gravado

  // Detalhes do Pedido: abre e fecha
  const cabeca = raiz.querySelector('.cartao__cabeca');
  const corpo = raiz.querySelector('.cartao__corpo');
  cabeca.addEventListener('click', () => {
    const aberto = cabeca.getAttribute('aria-expanded') === 'true';
    cabeca.setAttribute('aria-expanded', String(!aberto));
    corpo.hidden = aberto;
  });

  // Copiar código: ícone vira ✓ por 1,5 s (P9)
  const botaoCopiar = raiz.querySelector('.copiar');
  botaoCopiar.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(ticket.codigoBusca);
    } catch {
      return;
    }
    botaoCopiar.innerHTML = ic.ok(22);
    setTimeout(() => (botaoCopiar.innerHTML = ic.copiar(22)), 1500);
  });

  return {
    destruir() {
      fecharInstrucoes();
      validacao.destruir();
      if (urlFundo) URL.revokeObjectURL(urlFundo); // libera a imagem da memória ao sair da tela
    },
  };
}
