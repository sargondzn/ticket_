// Junta do ticket e validação por deslize (02-contratos.md §5).
// Máquina de estados: 01-spec-funcional.md §4. Tempos: 03-spec-design.md §7.
import { mao, arco, camera, okCirculo } from './icones.js';
import { abrirDialogo } from './dialogo.js';
import { horaMinuto } from '../lib/formato.js';

const N_BOLINHAS = 16; // onda de brilho (INTEIRO)
const N_SERRA = 14; // serrilhado (VALIDADO)
const LIMITE = 0.4; // fração da largura do ticket (P15)
const T = { carregando1: 1000, carregando2: 1200, rompendo: 400 };

const repetir = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

export function montarValidacao(raiz, { validadoEm, aoConfirmar }) {
  raiz.innerHTML = `
    <div class="junta__pontos" aria-hidden="true">${repetir(N_BOLINHAS + 2, (i) => `<i style="--i:${i}"></i>`)}</div>
    <div class="junta__serra junta__serra--cima" aria-hidden="true">${repetir(N_SERRA, () => '<i></i>')}</div>
    <div class="junta__serra junta__serra--baixo" aria-hidden="true">${repetir(N_SERRA, () => '<i></i>')}</div>
    <p class="junta__validado" role="status"></p>
    <div class="junta__faixa" aria-hidden="true"></div>
    <div class="junta__botao" role="img" aria-label="Deslize para a direita para validar">
      <span class="junta__mao">${mao(36)}</span>${arco()}
    </div>`;

  const faixa = raiz.querySelector('.junta__faixa');
  const texto = raiz.querySelector('.junta__validado');
  const timers = new Set();
  let dialogo = null;
  let tDeslize = null;

  const ir = (estado) => (raiz.dataset.estado = estado);
  const depois = (ms, fn) => {
    const id = setTimeout(() => (timers.delete(id), fn()), ms);
    timers.add(id);
  };
  const mostrarValidado = (data) =>
    (texto.innerHTML = `${okCirculo(20)}<span>Validado às ${horaMinuto(data)}</span>`);

  // Já validado antes: entra direto, sem animação
  if (validadoEm) {
    mostrarValidado(new Date(validadoEm));
    ir('validado');
    return { destruir: () => (raiz.innerHTML = '') };
  }
  ir('inteiro');

  // --- INTEIRO → ARRASTANDO → CARREGANDO_1 ---
  let inicioX = null;
  faixa.addEventListener('pointerdown', (e) => {
    if (raiz.dataset.estado !== 'inteiro') return;
    inicioX = e.clientX;
    try {
      faixa.setPointerCapture(e.pointerId); // segue o dedo mesmo fora da faixa
    } catch {}
    ir('arrastando');
  });
  faixa.addEventListener('pointermove', (e) => {
    if (raiz.dataset.estado !== 'arrastando') return;
    if (e.clientX - inicioX >= raiz.offsetWidth * LIMITE) {
      tDeslize = new Date(); // P3: horário do deslize
      carregar1();
    }
  });
  const soltar = () => raiz.dataset.estado === 'arrastando' && ir('inteiro');
  faixa.addEventListener('pointerup', soltar);
  faixa.addEventListener('pointercancel', soltar);

  function carregar1() {
    ir('carregando');
    depois(T.carregando1, confirmar);
  }

  // --- CONFIRMANDO ---
  function confirmar() {
    ir('confirmando');
    dialogo = abrirDialogo(`
      <div class="dialogo__cabeca">${camera(48)}</div>
      <div class="dialogo__corpo">
        <h2 class="confirmar__titulo">Você está no cinema e mostrando seu(s) ingresso(s) ao bilheteiro?</h2>
        <p class="confirmar__texto">Ao prosseguir, você já estará usando o seu ingresso e não poderá voltar atrás.</p>
        <div class="confirmar__botoes">
          <button class="botao-texto" data-acao="cancelar">Cancelar</button>
          <button class="botao-texto" data-acao="prosseguir">Prosseguir</button>
        </div>
      </div>`);
    const { caixa, fechar } = dialogo;
    caixa.querySelector('[data-acao="cancelar"]').addEventListener('click', () => {
      fechar();
      dialogo = null;
      tDeslize = null;
      ir('inteiro');
    });
    caixa.querySelector('[data-acao="prosseguir"]').addEventListener('click', () => {
      fechar().then(carregar2);
      dialogo = null;
    });
    caixa.querySelector('[data-acao="prosseguir"]').focus({ preventScroll: true });
  }

  // --- CARREGANDO_2 → ROMPENDO → VALIDADO ---
  function carregar2() {
    ir('carregando');
    depois(T.carregando2, () => {
      mostrarValidado(tDeslize);
      ir('rompendo');
      depois(T.rompendo, () => {
        ir('validado');
        aoConfirmar(tDeslize);
      });
    });
  }

  return {
    destruir() {
      timers.forEach(clearTimeout);
      dialogo?.fechar();
      raiz.innerHTML = '';
    },
  };
}
