// Armazenamento (02-contratos.md §1–2). IndexedDB fica de fora: só existe no navegador.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// localStorage mínimo em memória para rodar no Node.
const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
  clear: () => mem.clear(),
};

const { load, save, getEstado, setEstado, exemplo, limparTudo } = await import('../src/store.js');
const { RE_CODIGO_BUSCA, RE_NUMERO_PEDIDO } = await import('../src/lib/codigos.js');

beforeEach(() => localStorage.clear());

test('primeira abertura cria e grava o ticket de exemplo', () => {
  const t = load();
  assert.equal(t.filme.titulo, 'Filme Exemplo');
  assert.equal(t.cinema, 'Cine Exemplo - Centro');
  assert.match(t.codigoBusca, RE_CODIGO_BUSCA);
  assert.match(t.numeroPedido, RE_NUMERO_PEDIDO);
  assert.deepEqual(load(), t, 'segunda leitura devolve o mesmo ticket');
});

test('exemplo segue o formato do contrato', () => {
  const t = exemplo(new Date(2026, 11, 13, 9, 5));
  assert.equal(t.sessao.data, '2026-12-13');
  assert.equal(t.pedido.dataCompra, '2026-12-13T09:05');
  assert.match(t.sessao.horario, /^\d{2}:\d{2}$/);
  assert.ok(t.sessao.assentos.every((a) => typeof a.fileira === 'string' && typeof a.numero === 'string'));
  assert.ok(t.ingressos.every((i) => Number.isInteger(i.quantidade) && i.tipo === i.tipo.toUpperCase()));
  assert.ok(Number.isInteger(t.pedido.totalTaxa) && Number.isInteger(t.pedido.valorTotal));
  assert.equal(t.filme.imagemId, null);
});

test('save grava e load devolve o ticket editado', () => {
  const t = load();
  t.filme.titulo = 'Outro Filme';
  save(t);
  assert.equal(load().filme.titulo, 'Outro Filme');
});

test('JSON inválido ou incompleto recria o exemplo', () => {
  for (const lixo of ['{quebrado', '{"codigoBusca":1}', 'null']) {
    localStorage.setItem('demo.ticket.v1', lixo);
    assert.equal(load().filme.titulo, 'Filme Exemplo', lixo);
  }
});

test('estado começa no padrão e aceita atualização parcial', () => {
  assert.deepEqual(getEstado(), { validadoEm: null, ocultarInstrucoes: false });
  setEstado({ ocultarInstrucoes: true });
  setEstado({ validadoEm: '2026-12-13T19:17:00.000Z' });
  assert.deepEqual(getEstado(), { validadoEm: '2026-12-13T19:17:00.000Z', ocultarInstrucoes: true });
  localStorage.setItem('demo.estado.v1', '{quebrado');
  assert.deepEqual(getEstado(), { validadoEm: null, ocultarInstrucoes: false });
});

test('limparTudo apaga ingresso e estado; o próximo load recria o exemplo', async () => {
  const t = load();
  t.filme.titulo = 'Editado';
  save(t);
  setEstado({ validadoEm: '2026-12-13T19:17:00.000Z', ocultarInstrucoes: true });
  await limparTudo();
  assert.equal(load().filme.titulo, 'Filme Exemplo');
  assert.deepEqual(getEstado(), { validadoEm: null, ocultarInstrucoes: false });
});

test('ingresso salvo no formato antigo é migrado ao abrir', () => {
  const antigo = exemplo();
  antigo.filme.origem = 'INTERNACIONAL';
  delete antigo.filme.salasEspeciais;
  save(antigo);
  const t = load();
  assert.equal(t.filme.origem, 'LEGENDADO');
  assert.deepEqual(t.filme.salasEspeciais, []);
});
