// Contrato dos geradores (02-contratos.md §3): JS e Python seguem as mesmas regras.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  DIGITOS,
  LETRAS,
  RE_CODIGO_BUSCA,
  RE_NUMERO_PEDIDO,
  MINUSCULAS_E_DIGITOS,
  limparNumeroPedido,
  gerarCodigoBusca,
  gerarNumeroPedido,
} from '../src/lib/codigos.js';

const N = 2000;

test('as regex aceitam os exemplos da spec e recusam formatos errados', () => {
  assert.match('001DA192A', RE_CODIGO_BUSCA);
  assert.match('6aef8928c474b560', RE_NUMERO_PEDIDO);
  for (const ruim of ['001DA1926A', '001DA192', '001DA192AB', '001da192A', '01DA1926A', '0012A192A', '001DA19AA', '001DA1921', 'DEMO-K7QX2M']) {
    assert.doesNotMatch(ruim, RE_CODIGO_BUSCA, ruim);
  }
  for (const ruim of ['6aef8928c474b56', '6aef8928c474b5601', '6AEF8928C474B560', '6aef8928-474b560', 'PD20261213048217', '6aef8928c474b5609bc7dd87']) {
    assert.doesNotMatch(ruim, RE_NUMERO_PEDIDO, ruim);
  }
});

test('JS: códigos gerados seguem o formato e usam o alfabeto inteiro', () => {
  const vistos = new Set();
  for (let i = 0; i < N; i++) {
    const c = gerarCodigoBusca();
    assert.match(c, RE_CODIGO_BUSCA);
    assert.match(gerarNumeroPedido(), RE_NUMERO_PEDIDO);
    for (const ch of c) vistos.add(ch);
  }
  assert.equal(vistos.size, DIGITOS.length + LETRAS.length);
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

test('JS: n° do pedido usa todas as minúsculas e dígitos', () => {
  const vistos = new Set();
  for (let i = 0; i < N; i++) for (const ch of gerarNumeroPedido()) vistos.add(ch);
  assert.equal(vistos.size, MINUSCULAS_E_DIGITOS.length);
});

test('digitação do n° do pedido vira minúsculas, só [a-z0-9], até 16', () => {
  assert.equal(limparNumeroPedido('6AEF-8928 c474b5609bc7'), '6aef8928c474b560');
  assert.equal(limparNumeroPedido('abc'), 'abc');
  assert.equal(limparNumeroPedido('ção!'), 'o');
});
