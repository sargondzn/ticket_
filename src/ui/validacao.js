// Junta do ticket e validação por deslize (02-contratos.md §5).
// Passo 4: só o visual do estado INTEIRO. A máquina de estados entra no passo 6.
import { mao } from './icones.js';

const N_BOLINHAS = 16;

export function montarValidacao(raiz) {
  const bolinhas = Array.from({ length: N_BOLINHAS + 2 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
  raiz.innerHTML = `
    <div class="junta__pontos" aria-hidden="true">${bolinhas}</div>
    <div class="junta__botao" aria-label="Deslize para a direita para validar">${mao(36)}</div>`;
  return { destruir: () => (raiz.innerHTML = '') };
}
