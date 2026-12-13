// Formatação de exibição: datas, moeda, celular, assentos (02-contratos.md §1.1).

const ENT = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ENT[c]);

// "2026-11-07" → "07/11"
export function dataCurta(iso) {
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
}

// "2026-11-07T17:25" → "07/11/2026 17:25"
export function dataHora(iso) {
  const [data, hora = ''] = iso.split('T');
  const [a, m, d] = data.split('-');
  return `${d}/${m}/${a} ${hora.slice(0, 5)}`;
}

// Date → "HH:MM" no fuso do aparelho
export const horaMinuto = (date) => date.toTimeString().slice(0, 5);

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
// 5888 (centavos) → "R$ 58,88"
export const moeda = (centavos) => BRL.format(centavos / 100).replace(/\s/, ' ');

// "62998372753" → "(62) 998372753"; texto já formatado passa direto
export function celular(s) {
  const d = String(s).replace(/\D/g, '');
  return /^\d{10,11}$/.test(d) && !/[()]/.test(s) ? `(${d.slice(0, 2)}) ${d.slice(2)}` : s;
}

// [{fileira:"k",numero:"1"},…] → "k 1, k 2" (P6)
export const assentos = (lista) => lista.map((a) => `${a.fileira} ${a.numero}`).join(', ');

// Soma das quantidades (P5)
export const totalIngressos = (lista) => lista.reduce((n, i) => n + i.quantidade, 0);
