// Entrada do app: registra o service worker e faz o roteamento por hash.
import { load } from './store.js';
import { renderIngresso } from './ui/ingresso.js';

const app = document.getElementById('app');

let telaAtual = null;

const rotas = {
  '#/ingresso': () => renderIngresso(app, load()), // load() cria o exemplo na 1ª abertura (§1.3)
  '#/editar': () => tela('Cine Demo · Editar'),
};

// Provisório até o passo 7.
function tela(titulo) {
  app.innerHTML = '';
  app.className = '';
  const h = document.createElement('h1');
  h.className = 'placeholder';
  h.textContent = titulo;
  app.append(h);
}

function rotear() {
  const render = rotas[location.hash];
  if (!render) {
    location.replace('#/ingresso');
    return;
  }
  telaAtual?.destruir?.();
  telaAtual = render();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', rotear);
rotear();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`);
}
