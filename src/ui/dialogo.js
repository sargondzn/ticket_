// Base dos diálogos (modal de instruções e confirmação): véu, foco preso, fade.
// 03-spec-design.md §5–6; 01-spec-funcional.md §6 (acessibilidade mínima).

const FOCAVEIS = 'button, input, [tabindex]:not([tabindex="-1"])';
const FADE_MS = 200;

export function abrirDialogo(conteudoHTML) {
  const veu = document.createElement('div');
  veu.className = 'veu';
  veu.innerHTML = `<div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="dialogo-titulo">${conteudoHTML}</div>`;
  const caixa = veu.firstElementChild;
  caixa.querySelector('h2')?.setAttribute('id', 'dialogo-titulo');

  const focoAnterior = document.activeElement;

  // Foco preso: Tab circula só dentro do diálogo
  veu.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const itens = [...caixa.querySelectorAll(FOCAVEIS)];
    const [primeiro, ultimo] = [itens[0], itens.at(-1)];
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  });

  document.body.append(veu);
  document.documentElement.classList.add('travado');
  requestAnimationFrame(() => veu.classList.add('veu--aberto'));

  let fechando = null;
  function fechar() {
    fechando ??= new Promise((ok) => {
      veu.classList.remove('veu--aberto');
      setTimeout(() => {
        veu.remove();
        if (!document.querySelector('.veu')) document.documentElement.classList.remove('travado');
        focoAnterior?.focus?.();
        ok();
      }, FADE_MS);
    });
    return fechando;
  }

  return { caixa, fechar };
}
