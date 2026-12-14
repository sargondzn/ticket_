// Aba de edição (#/editar): 01-spec-funcional.md §3.
// Trabalha numa cópia do ingresso; só grava em "Salvar".
import { load, save, setEstado, putImagem, getImagemURL, removeImagem, limparTudo, ORIGENS, SALAS_ESPECIAIS } from '../store.js';
import { gerarCodigoBusca, gerarNumeroPedido, limparNumeroPedido, RE_NUMERO_PEDIDO } from '../lib/codigos.js';
import { prepararImagem } from '../lib/imagem.js';
import { esc, moeda } from '../lib/formato.js';
import { abrirDialogo } from './dialogo.js';

const CLASSIFICACOES = ['L', '10', '12', '14', '16', '18'];
const TIPOS_SUGERIDOS = ['MEIA', 'INTEIRA', 'MEIA ESTUDANTE'];

// --- Regras do formulário (puras, testadas em tests/editar.test.js) ---

const vazio = (v) => !String(v ?? '').trim();

export function erros(t) {
  const lista = [];
  const exigir = (valor, nome) => vazio(valor) && lista.push(`Preencha: ${nome}.`);
  if (!RE_NUMERO_PEDIDO.test(t.numeroPedido ?? ''))
    lista.push('O n° do pedido precisa ter 16 caracteres (letras minúsculas e números).');
  exigir(t.filme.titulo, 'título do filme');
  exigir(t.cinema, 'nome do cinema');
  exigir(t.sessao.data, 'data da sessão');
  exigir(t.sessao.horario, 'horário da sessão');
  exigir(t.sessao.sala, 'sala');
  if (!t.sessao.assentos.length) lista.push('Adicione pelo menos um assento.');
  if (t.sessao.assentos.some((a) => vazio(a.fileira) || vazio(a.numero)))
    lista.push('Todo assento precisa de fileira e número.');
  if (!t.ingressos.length) lista.push('Adicione pelo menos um tipo de ingresso.');
  if (t.ingressos.some((i) => vazio(i.tipo) || !(i.quantidade >= 1)))
    lista.push('Todo tipo de ingresso precisa de nome e quantidade a partir de 1.');
  exigir(t.pedido.dataCompra, 'data da compra');
  exigir(t.pedido.clienteNome, 'nome do cliente');
  exigir(t.pedido.clienteCelular, 'celular');
  return lista;
}

// Celular: só dígitos, até 11 → "(DD) NNNNNNNNN"
export function mascaraCelular(texto) {
  const d = texto.replace(/\D/g, '').slice(0, 11);
  return d.length <= 2 ? d : `(${d.slice(0, 2)}) ${d.slice(2)}`;
}

// Valor: dígitos digitados viram centavos ("5888" → 5888 → "R$ 58,88")
export const centavosDe = (texto) => Number(texto.replace(/\D/g, '').slice(0, 9) || 0);

// --- Tela ---

const campo = (rotulo, entrada) => `<label class="campo"><span>${rotulo}</span>${entrada}</label>`;
const texto = (caminho, extra = '') => `<input data-campo="${caminho}" ${extra} />`;
const opcoes = (caminho, valores) =>
  `<select data-campo="${caminho}">${valores.map((v) => `<option value="${v.valor ?? v}">${v.rotulo ?? v}</option>`).join('')}</select>`;

function linhasAssentos(t) {
  return t.sessao.assentos
    .map(
      (a, i) => `<div class="lista__item">
        ${campo('Fileira', `<input data-lista="assentos" data-i="${i}" data-chave="fileira" value="${esc(a.fileira)}" />`)}
        ${campo('Número', `<input data-lista="assentos" data-i="${i}" data-chave="numero" value="${esc(a.numero)}" inputmode="numeric" />`)}
        <button type="button" class="lista__remover" data-remover="assentos" data-i="${i}" aria-label="Remover assento">✕</button>
      </div>`
    )
    .join('');
}

function linhasIngressos(t) {
  return t.ingressos
    .map(
      (g, i) => `<div class="lista__item">
        ${campo('Qtd.', `<input data-lista="ingressos" data-i="${i}" data-chave="quantidade" value="${g.quantidade}" type="number" min="1" inputmode="numeric" />`)}
        ${campo('Tipo', `<input data-lista="ingressos" data-i="${i}" data-chave="tipo" value="${esc(g.tipo)}" list="tipos-sugeridos" autocapitalize="characters" />`)}
        <button type="button" class="lista__remover" data-remover="ingressos" data-i="${i}" aria-label="Remover tipo">✕</button>
      </div>`
    )
    .join('');
}

const html = () => `
  <h1 class="editar__titulo">Editar ingresso</h1>

  <section class="grupo">
    <h2>Códigos</h2>
    <div class="campo-acao">${campo('Código de busca', texto('codigoBusca', 'readonly'))}<button type="button" class="botao-sec" data-gerar="codigoBusca">Gerar novo</button></div>
    <div class="campo-acao">${campo('N° do pedido', texto('numeroPedido', 'data-mascara="pedido" maxlength="16" autocapitalize="off" autocomplete="off" spellcheck="false"'))}<button type="button" class="botao-sec" data-gerar="numeroPedido">Gerar novo</button></div>
  </section>

  <section class="grupo">
    <h2>Filme</h2>
    ${campo('Título', texto('filme.titulo'))}
    <div class="colunas3">
      ${campo('Classificação', opcoes('filme.classificacao', CLASSIFICACOES))}
      ${campo('Origem', opcoes('filme.origem', ORIGENS.map((o) => ({ valor: o, rotulo: o[0] + o.slice(1).toLowerCase() }))))}
      ${campo('Formato', opcoes('filme.formato', ['2D', '3D']))}
    </div>
    <fieldset class="salas">
      <legend>Salas especiais</legend>
      ${SALAS_ESPECIAIS.map((s) => `<label class="marcar"><input type="checkbox" data-sala="${s}" /><span>${s}</span></label>`).join('')}
    </fieldset>
  </section>

  <section class="grupo">
    <h2>Imagem de fundo</h2>
    <div class="previa"><span>Sem imagem</span></div>
    <input type="file" accept="image/*" hidden />
    <button type="button" class="botao-sec" data-enviar>Enviar do aparelho</button>
    <p class="nota" data-nota-imagem></p>
  </section>

  <section class="grupo">
    <h2>Cinema e sessão</h2>
    ${campo('Cinema', texto('cinema'))}
    <div class="colunas2">
      ${campo('Data', texto('sessao.data', 'type="date"'))}
      ${campo('Horário', texto('sessao.horario', 'type="time"'))}
    </div>
    ${campo('Sala', texto('sessao.sala'))}
    <h3>Assentos</h3>
    <div class="lista" data-lista-de="assentos"></div>
    <button type="button" class="botao-sec" data-adicionar="assentos">Adicionar assento</button>
  </section>

  <section class="grupo">
    <h2>Ingressos</h2>
    <div class="lista" data-lista-de="ingressos"></div>
    <datalist id="tipos-sugeridos">${TIPOS_SUGERIDOS.map((t) => `<option value="${t}"></option>`).join('')}</datalist>
    <button type="button" class="botao-sec" data-adicionar="ingressos">Adicionar tipo</button>
  </section>

  <section class="grupo">
    <h2>Pedido</h2>
    ${campo('Data e hora da compra', texto('pedido.dataCompra', 'type="datetime-local"'))}
    ${campo('Nome', texto('pedido.clienteNome', 'autocomplete="off"'))}
    ${campo('Celular', texto('pedido.clienteCelular', 'inputmode="numeric" data-mascara="celular" autocomplete="off"'))}
    <div class="colunas2">
      ${campo('Total taxa', texto('pedido.totalTaxa', 'inputmode="numeric" data-mascara="moeda"'))}
      ${campo('Valor total', texto('pedido.valorTotal', 'inputmode="numeric" data-mascara="moeda"'))}
    </div>
    ${campo('Texto de política', '<textarea data-campo="pedido.textoPolitica" rows="4"></textarea>')}
  </section>

  <section class="grupo">
    <h2>Estado</h2>
    <button type="button" class="botao-sec" data-estado="validacao">Redefinir validação</button>
    <button type="button" class="botao-sec" data-estado="instrucoes">Mostrar instruções de novo</button>
    <button type="button" class="botao-sec botao-sec--perigo" data-estado="limpar">Limpar todos os dados</button>
    <p class="nota" data-nota-estado role="status"></p>
  </section>

  <p class="editar__erros" role="alert" hidden></p>
  <div class="editar__acoes">
    <button type="button" class="botao-sec" data-acao="descartar">Descartar</button>
    <button type="button" class="botao-pri" data-acao="salvar">Salvar</button>
  </div>`;

const ler = (obj, caminho) => caminho.split('.').reduce((o, k) => o[k], obj);
function escrever(obj, caminho, valor) {
  const chaves = caminho.split('.');
  const ultima = chaves.pop();
  chaves.reduce((o, k) => o[k], obj)[ultima] = valor;
}

export function renderEditar(raiz) {
  raiz.className = 'tela-editar';
  raiz.innerHTML = html();

  let original = load();
  let t = structuredClone(original);
  let imagemNova = null; // enviada nesta sessão e ainda não salva
  let urlPrevia = null;
  let salvo = false;

  const $ = (sel) => raiz.querySelector(sel);

  // Preenche os campos simples a partir do rascunho
  function preencher() {
    raiz.querySelectorAll('[data-campo]').forEach((el) => {
      const v = ler(t, el.dataset.campo);
      const mascaras = { moeda, celular: mascaraCelular };
      el.value = mascaras[el.dataset.mascara]?.(v) ?? v;
    });
    raiz.querySelectorAll('[data-sala]').forEach((el) => (el.checked = t.filme.salasEspeciais.includes(el.dataset.sala)));
    desenharListas();
    desenharPrevia();
  }

  function desenharListas() {
    $('[data-lista-de="assentos"]').innerHTML = linhasAssentos(t);
    $('[data-lista-de="ingressos"]').innerHTML = linhasIngressos(t);
  }

  async function desenharPrevia() {
    if (urlPrevia) URL.revokeObjectURL(urlPrevia);
    urlPrevia = await getImagemURL(t.filme.imagemId).catch(() => null);
    const previa = $('.previa');
    previa.style.backgroundImage = urlPrevia ? `url("${urlPrevia}")` : '';
    previa.classList.toggle('previa--com', !!urlPrevia);
  }

  // Digitação: campos simples, máscaras e listas
  raiz.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.campo) {
      let valor = el.value;
      if (el.dataset.mascara === 'celular') valor = el.value = mascaraCelular(el.value);
      if (el.dataset.mascara === 'pedido') valor = el.value = limparNumeroPedido(el.value);
      if (el.dataset.mascara === 'moeda') {
        valor = centavosDe(el.value);
        el.value = moeda(valor);
      }
      escrever(t, el.dataset.campo, valor);
    }
    if (el.dataset.lista) {
      const valor = el.dataset.chave === 'quantidade' ? Number(el.value) : el.value;
      listaDe(el.dataset.lista)[+el.dataset.i][el.dataset.chave] = valor;
    }
  });
  raiz.addEventListener('change', (e) => {
    if (e.target.tagName === 'SELECT') escrever(t, e.target.dataset.campo, e.target.value);
    if (e.target.dataset.sala) {
      // mantém a ordem da lista, não a ordem dos toques
      const marcadas = [...raiz.querySelectorAll('[data-sala]:checked')].map((el) => el.dataset.sala);
      t.filme.salasEspeciais = SALAS_ESPECIAIS.filter((s) => marcadas.includes(s));
    }
  });

  const listaDe = (nome) => (nome === 'assentos' ? t.sessao.assentos : t.ingressos);
  const nota = (sel, msg) => ($(sel).textContent = msg);

  raiz.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;

    if (d.gerar) {
      t[d.gerar] = d.gerar === 'codigoBusca' ? gerarCodigoBusca() : gerarNumeroPedido();
      $(`[data-campo="${d.gerar}"]`).value = t[d.gerar];
    } else if (d.adicionar) {
      listaDe(d.adicionar).push(d.adicionar === 'assentos' ? { fileira: '', numero: '' } : { quantidade: 1, tipo: '' });
      desenharListas();
    } else if (d.remover) {
      listaDe(d.remover).splice(+d.i, 1);
      desenharListas();
    } else if (d.enviar !== undefined) {
      $('input[type="file"]').click();
    } else if (d.estado === 'validacao') {
      setEstado({ validadoEm: null });
      nota('[data-nota-estado]', 'Validação redefinida: o ingresso volta inteiro.');
    } else if (d.estado === 'instrucoes') {
      setEstado({ ocultarInstrucoes: false });
      nota('[data-nota-estado]', 'As instruções vão aparecer na próxima abertura do ingresso.');
    } else if (d.estado === 'limpar') {
      confirmarLimpeza();
    } else if (d.acao === 'descartar') {
      location.hash = '#/ingresso';
    } else if (d.acao === 'salvar') {
      salvar();
    }
  });

  // Imagem enviada: reduz, guarda no aparelho e mostra a prévia
  $('input[type="file"]').addEventListener('change', async (e) => {
    const arquivo = e.target.files[0];
    e.target.value = '';
    if (!arquivo) return;
    nota('[data-nota-imagem]', 'Carregando imagem…');
    try {
      const id = await putImagem(await prepararImagem(arquivo));
      if (imagemNova) removeImagem(imagemNova);
      imagemNova = t.filme.imagemId = id;
      await desenharPrevia();
      nota('[data-nota-imagem]', '');
    } catch {
      nota('[data-nota-imagem]', 'Não foi possível usar essa imagem. Tente outro arquivo.');
    }
  });

  function salvar() {
    const lista = erros(t);
    const caixa = $('.editar__erros');
    caixa.hidden = !lista.length;
    caixa.innerHTML = lista.map(esc).join('<br />');
    if (lista.length) {
      caixa.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    t.ingressos.forEach((g) => (g.tipo = g.tipo.trim().toUpperCase()));
    if (original.filme.imagemId && original.filme.imagemId !== t.filme.imagemId) removeImagem(original.filme.imagemId);
    save(t);
    salvo = true;
    location.hash = '#/ingresso';
  }

  function confirmarLimpeza() {
    const { caixa, fechar } = abrirDialogo(`
      <div class="dialogo__corpo">
        <h2 class="confirmar__titulo">Limpar todos os dados?</h2>
        <p class="confirmar__texto">O ingresso editado, a validação, as preferências e as imagens serão apagados. Um ingresso de exemplo novo será criado.</p>
        <div class="confirmar__botoes">
          <button class="botao-texto" data-acao="cancelar">Cancelar</button>
          <button class="botao-texto" data-acao="limpar">Limpar</button>
        </div>
      </div>`);
    caixa.querySelector('[data-acao="cancelar"]').addEventListener('click', fechar);
    caixa.querySelector('[data-acao="limpar"]').addEventListener('click', async () => {
      await fechar();
      await limparTudo();
      imagemNova = null;
      original = load(); // recria o exemplo
      t = structuredClone(original);
      preencher();
      nota('[data-nota-estado]', 'Dados apagados. Ingresso de exemplo criado.');
    });
    caixa.querySelector('[data-acao="cancelar"]').focus({ preventScroll: true });
  }

  preencher();

  return {
    destruir() {
      if (!salvo && imagemNova) removeImagem(imagemNova); // descartou: não deixa imagem órfã
      if (urlPrevia) URL.revokeObjectURL(urlPrevia);
    },
  };
}
