// Geradores de código (02-contratos.md §3). Mesma regra de tools/gerar_codigos.py.

export const ALFABETO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sem 0/O/1/I/L
export const RE_CODIGO_BUSCA = /^DEMO-[A-HJKMNP-Z2-9]{6}$/;
export const RE_NUMERO_PEDIDO = /^PD\d{14}$/;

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

export const gerarCodigoBusca = () => `DEMO-${sortear(ALFABETO, 6)}`;
export const gerarNumeroPedido = () => `PD${sortear('0123456789', 14)}`;
