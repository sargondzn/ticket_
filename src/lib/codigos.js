// Geradores de código (02-contratos.md §3). Mesma regra de tools/gerar_codigos.py.

export const DIGITOS = '0123456789';
export const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// Código de busca: NNNLLNNNL (N = dígito, L = letra maiúscula). Ex.: 001DA192A
export const RE_CODIGO_BUSCA = /^\d{3}[A-Z]{2}\d{3}[A-Z]$/;
export const MINUSCULAS_E_DIGITOS = 'abcdefghijklmnopqrstuvwxyz0123456789';
// N° do pedido: 16 caracteres entre letras minúsculas e dígitos. Ex.: 6aef8928c474b560
export const TAMANHO_PEDIDO = 16;
export const RE_NUMERO_PEDIDO = /^[a-z0-9]{16}$/;

// Sorteia n caracteres de `alfabeto` sem viés (descarta bytes fora do maior múltiplo).
function sortear(alfabeto, n) {
  const limite = 256 - (256 % alfabeto.length);
  let saida = '';
  while (saida.length < n) {
    for (const b of crypto.getRandomValues(new Uint8Array(n * 2))) {
      if (b < limite && saida.length < n) saida += alfabeto[b % alfabeto.length];
    }
  }
  return saida;
}

export const gerarCodigoBusca = () =>
  sortear(DIGITOS, 3) + sortear(LETRAS, 2) + sortear(DIGITOS, 3) + sortear(LETRAS, 1);
export const gerarNumeroPedido = () => sortear(MINUSCULAS_E_DIGITOS, TAMANHO_PEDIDO);

// Digitação do n° do pedido: minúsculas, só [a-z0-9], até 16 caracteres.
export const limparNumeroPedido = (texto) =>
  texto.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, TAMANHO_PEDIDO);
