// Regras do formulário da aba de edição (01-spec-funcional.md §3).
import { test } from 'node:test';
import assert from 'node:assert/strict';

globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };
const { erros, mascaraCelular, centavosDe } = await import('../src/ui/editar.js');
const { exemplo } = await import('../src/store.js');

test('o ingresso de exemplo passa na validação', () => {
  assert.deepEqual(erros(exemplo()), []);
});

test('campos obrigatórios vazios geram mensagens', () => {
  const t = exemplo();
  t.filme.titulo = '  ';
  t.pedido.clienteNome = '';
  assert.deepEqual(erros(t), ['Preencha: título do filme.', 'Preencha: nome do cliente.']);
});

test('assentos e ingressos precisam estar completos', () => {
  const t = exemplo();
  t.sessao.assentos.push({ fileira: 'k', numero: '' });
  t.ingressos.push({ quantidade: 0, tipo: 'INTEIRA' });
  assert.equal(erros(t).length, 2);
  t.sessao.assentos = [];
  t.ingressos = [];
  assert.deepEqual(erros(t), ['Adicione pelo menos um assento.', 'Adicione pelo menos um tipo de ingresso.']);
});

test('máscara do celular', () => {
  assert.equal(mascaraCelular('62998372753'), '(62) 998372753');
  assert.equal(mascaraCelular('(62) 9983-72753 99'), '(62) 998372753');
  assert.equal(mascaraCelular('6'), '6');
});

test('valor digitado vira centavos', () => {
  assert.equal(centavosDe('R$ 58,889'), 58889);
  assert.equal(centavosDe('R$ 5,8'), 58);
  assert.equal(centavosDe(''), 0);
});

test('n° do pedido fora do formato gera mensagem', () => {
  const t = exemplo();
  t.numeroPedido = 'abc';
  assert.deepEqual(erros(t), ['O n° do pedido precisa ter 16 caracteres (letras minúsculas e números).']);
});
