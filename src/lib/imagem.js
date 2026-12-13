// Prepara a imagem de fundo enviada: reduz para no máximo 1280 px de largura, em JPEG (02-contratos.md §2).
const LARGURA_MAX = 1280;

export async function prepararImagem(arquivo) {
  const bitmap = await createImageBitmap(arquivo);
  const escala = Math.min(1, LARGURA_MAX / bitmap.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * escala);
  canvas.height = Math.round(bitmap.height * escala);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((ok, erro) =>
    canvas.toBlob((blob) => (blob ? ok(blob) : erro(new Error('Não foi possível ler a imagem'))), 'image/jpeg', 0.85)
  );
}
