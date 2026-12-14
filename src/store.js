// Única porta de leitura e escrita dos dados (02-contratos.md §2).
import { gerarCodigoBusca, gerarNumeroPedido, RE_NUMERO_PEDIDO } from './lib/codigos.js';

const K_TICKET = 'demo.ticket.v1';
const K_ESTADO = 'demo.estado.v1';
const ESTADO_PADRAO = { validadoEm: null, ocultarInstrucoes: false };

const pad = (n) => String(n).padStart(2, '0');
const isoData = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Ticket de exemplo (§1.3): dados fictícios, códigos gerados na hora.
export function exemplo(agora = new Date()) {
  return {
    codigoBusca: gerarCodigoBusca(),
    numeroPedido: gerarNumeroPedido(),
    cinema: 'Cine Exemplo - Centro',
    filme: { titulo: 'Filme Exemplo', classificacao: '14', origem: 'NACIONAL', formato: '2D', salasEspeciais: [], imagemId: null },
    sessao: {
      data: isoData(agora),
      horario: '19:20',
      sala: 'Sala 5',
      assentos: [
        { fileira: 'k', numero: '1' },
        { fileira: 'k', numero: '2' },
      ],
    },
    ingressos: [{ quantidade: 2, tipo: 'MEIA' }],
    pedido: {
      dataCompra: `${isoData(agora)}T${pad(agora.getHours())}:${pad(agora.getMinutes())}`,
      clienteNome: 'Cliente Exemplo',
      clienteCelular: '(00) 000000000',
      totalTaxa: 1288,
      valorTotal: 5888,
      textoPolitica:
        'O pedido não pode mais ser cancelado, pois o prazo limite para cancelamento foi atingido. Para mais informações, consulte nossas políticas de troca e cancelamento.',
    },
  };
}

function lerJSON(chave) {
  try {
    return JSON.parse(localStorage.getItem(chave));
  } catch {
    return null;
  }
}

// Checagem mínima de formato: se falhar, o app recria o exemplo (§2).
const ticketValido = (t) =>
  t && typeof t.codigoBusca === 'string' && t.filme && t.sessao && Array.isArray(t.ingressos) && t.pedido;

export const ORIGENS = ['DUBLADO', 'LEGENDADO', 'NACIONAL'];
export const SALAS_ESPECIAIS = ['VIP', 'INFINITY VISION', 'LASER', 'XD'];

// Ingressos salvos antes da troca de origem/salas especiais continuam abrindo.
function migrar(t) {
  if (!ORIGENS.includes(t.filme.origem)) t.filme.origem = 'LEGENDADO'; // antigo INTERNACIONAL
  t.filme.salasEspeciais ??= [];
  if (!RE_NUMERO_PEDIDO.test(t.numeroPedido ?? '')) t.numeroPedido = gerarNumeroPedido(); // antigo PD + 14 dígitos
  return t;
}

export function load() {
  const t = lerJSON(K_TICKET);
  if (ticketValido(t)) return migrar(t);
  const novo = exemplo();
  save(novo);
  return novo;
}

export function save(ticket) {
  localStorage.setItem(K_TICKET, JSON.stringify(ticket));
}

export function getEstado() {
  return { ...ESTADO_PADRAO, ...lerJSON(K_ESTADO) };
}

export function setEstado(parcial) {
  const novo = { ...getEstado(), ...parcial };
  localStorage.setItem(K_ESTADO, JSON.stringify(novo));
  return novo;
}

// --- Imagens (IndexedDB `demo-db`, store `imagens`) ---

let conexao;
function db() {
  conexao ??= new Promise((ok, erro) => {
    const req = indexedDB.open('demo-db', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('imagens');
    req.onsuccess = () => ok(req.result);
    req.onerror = () => erro(req.error);
  });
  return conexao;
}

async function transacao(modo, fn) {
  const store = (await db()).transaction('imagens', modo).objectStore('imagens');
  return new Promise((ok, erro) => {
    const req = fn(store);
    req.onsuccess = () => ok(req.result);
    req.onerror = () => erro(req.error);
  });
}

export async function putImagem(blob) {
  const id = crypto.randomUUID();
  await transacao('readwrite', (s) => s.put(blob, id));
  return id;
}

export async function getImagemURL(id) {
  if (!id) return null;
  const blob = await transacao('readonly', (s) => s.get(id));
  return blob ? URL.createObjectURL(blob) : null;
}

export async function removeImagem(id) {
  if (id) await transacao('readwrite', (s) => s.delete(id));
}

// "Limpar todos os dados": apaga ingresso, estado e imagens (01-spec-funcional.md §3).
export async function limparTudo() {
  localStorage.removeItem(K_TICKET);
  localStorage.removeItem(K_ESTADO);
  if (typeof indexedDB === 'undefined') return;
  if (conexao) (await conexao).close();
  conexao = undefined;
  await new Promise((ok) => {
    const req = indexedDB.deleteDatabase('demo-db');
    req.onsuccess = req.onerror = req.onblocked = () => ok();
  });
}
