// Entrada do app: registra o service worker e faz o roteamento por hash.
const app = document.getElementById('app');

const rotas = {
  '#/ingresso': () => tela('Cine Demo'),
  '#/editar': () => tela('Cine Demo · Editar'),
};

function tela(titulo) {
  app.innerHTML = '';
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
  render();
}

window.addEventListener('hashchange', rotear);
rotear();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`);
}
