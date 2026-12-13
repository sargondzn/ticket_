// Formatação de exibição (02-contratos.md §1.1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { esc, dataCurta, dataHora, moeda, celular, assentos, totalIngressos } from '../src/lib/formato.js';

test('datas', () => {
  assert.equal(dataCurta('2026-11-07'), '07/11');
  assert.equal(dataHora('2026-11-07T17:25'), '07/11/2026 17:25');
});

test('moeda em centavos', () => {
  assert.equal(moeda(5888), 'R$ 58,88');
  assert.equal(moeda(1288), 'R$ 12,88');
  assert.equal(moeda(125888), 'R$ 1.258,88');
});

test('celular', () => {
  assert.equal(celular('62998372753'), '(62) 998372753');
  assert.equal(celular('(62) 998372753'), '(62) 998372753');
});

test('assentos como na referência (P6)', () => {
  assert.equal(assentos([{ fileira: 'k', numero: '1' }, { fileira: 'k', numero: '2' }]), 'k 1, k 2');
  assert.equal(assentos([{ fileira: 'H', numero: '16' }, { fileira: 'H', numero: '15' }]), 'H 16, H 15');
});

test('total de ingressos é a soma (P5)', () => {
  assert.equal(totalIngressos([{ quantidade: 2, tipo: 'MEIA' }, { quantidade: 1, tipo: 'INTEIRA' }]), 3);
});

test('esc neutraliza HTML vindo dos dados', () => {
  assert.equal(esc('<b>"x"&\'y\'</b>'), '&lt;b&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/b&gt;');
});
