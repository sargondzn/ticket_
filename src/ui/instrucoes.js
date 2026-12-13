// Modal "Veja como funciona a retirada pelo aplicativo" (01-spec-funcional.md §2.2).
import { getEstado, setEstado } from '../store.js';
import { abrirDialogo } from './dialogo.js';
import { ilustracaoIngresso } from './icones.js';

const ITENS = [
  'Este é um ingresso virtual no seu aplicativo',
  'Seu ingresso não estará vinculado à sua conta, mas sim ao seu aparelho celular',
  'Você precisa apresentar este ingresso na entrada do cinema',
  'Para usar seu ingresso você precisará destacá-lo no aplicativo do seu aparelho',
  'Destaque seu ingresso apenas quando chegar ao cinema, na frente do bilheteiro',
];

// Devolve uma função que fecha o modal (usada quando a tela troca com ele aberto).
export function mostrarInstrucoes() {
  if (getEstado().ocultarInstrucoes) return () => {};

  const { caixa, fechar } = abrirDialogo(
    `<div class="dialogo__cabeca dialogo__cabeca--alta">${ilustracaoIngresso()}</div>
     <div class="dialogo__corpo">
       <h2 class="dialogo__titulo">Veja como funciona a retirada pelo aplicativo</h2>
       <ol class="instrucoes">${ITENS.map((t) => `<li>${t}</li>`).join('')}</ol>
       <div class="instrucoes__rodape">
         <label class="marcar"><input type="checkbox" /><span>Não mostrar novamente</span></label>
         <button class="botao-texto">Entendi</button>
       </div>
     </div>`
  );

  // Esmaecimento no topo/base só quando há texto escondido naquele lado
  const lista = caixa.querySelector('.instrucoes');
  const atualizarFade = () => {
    lista.classList.toggle('fade-topo', lista.scrollTop > 1);
    lista.classList.toggle('fade-base', lista.scrollTop + lista.clientHeight < lista.scrollHeight - 1);
  };
  lista.addEventListener('scroll', atualizarFade, { passive: true });
  requestAnimationFrame(atualizarFade);

  const entendi = caixa.querySelector('.botao-texto');
  entendi.addEventListener('click', () => {
    if (caixa.querySelector('input').checked) setEstado({ ocultarInstrucoes: true });
    fechar();
  });
  entendi.focus({ preventScroll: true });
  return fechar;
}
