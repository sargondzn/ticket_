// Contrato dos geradores (02-contratos.md §3): JS e Python seguem as mesmas regras.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  ALFABETO,
  RE_CODIGO_BUSCA,
  RE_NUMERO_PEDIDO,
  gerarCodigoBusca,
  gerarNumeroPedido,
} from '../src/lib/codigos.js';

const N = 2000;

test('as regex aceitam os exemplos da spec e recusam formatos errados', () => {
  assert.match('DEMO-K7QX2M', RE_CODIGO_BUSCA);
  assert.match('PD20261213048217', RE_NUMERO_PEDIDO);
  for (const ruim of ['DEMO-K7QX2', 'DEMO-K7QX2MM', 'demo-K7QX2M', 'DEMO-K7QX0M', 'DEMO-K7QXIM', 'DEMO-K7QXLM', 'DEMO-K7QXOM', '001DA1926A']) {
    assert.doesNotMatch(ruim, RE_CODIGO_BUSCA, ruim);
  }
  for (const ruim of ['PD2026121304821', 'PD202612130482170', 'pd20261213048217', '6aef8928c474b5609bc7dd87']) {
    assert.doesNotMatch(ruim, RE_NUMERO_PEDIDO, ruim);
  }
});

test('JS: códigos gerados seguem o formato e usam o alfabeto inteiro', () => {
  const vistos = new Set();
  for (let i = 0; i < N; i++) {
    const c = gerarCodigoBusca();
    assert.match(c, RE_CODIGO_BUSCA);
    assert.match(gerarNumeroPedido(), RE_NUMERO_PEDIDO);
    for (const ch of c.slice(5)) vistos.add(ch);
  }
  assert.equal(vistos.size, ALFABETO.length);
});

test('JS: códigos não se repetem em sequência', () => {
  const lote = new Set(Array.from({ length: N }, gerarCodigoBusca));
  assert.ok(lote.size > N * 0.99);
});

test('Python: a CLI imprime pares válidos no formato codigo<TAB>pedido', () => {
  const saida = execFileSync('python3', ['-I', 'tools/gerar_codigos.py', '--n', '200'], { encoding: 'utf8' });
  const linhas = saida.trim().split('\n');
  assert.equal(linhas.length, 200);
  for (const linha of linhas) {
    const [codigo, pedido, ...resto] = linha.split('\t');
    assert.equal(resto.length, 0);
    assert.match(codigo, RE_CODIGO_BUSCA);
    assert.match(pedido, RE_NUMERO_PEDIDO);
  }
});
