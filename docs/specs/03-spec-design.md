# Spec de design

Esta spec é do **agente de design**. Ela garante que a tela tenha a mesma organização, os mesmos elementos e as mesmas interações das referências, com a **identidade visual própria** do nosso app (`README.md`, "Regra de marca").

**O que copiamos da referência:**
- a ordem dos elementos;
- a hierarquia de texto (o que é rótulo, valor ou destaque);
- as proporções;
- os recortes do ticket;
- os estados;
- os tempos de animação;
- os textos funcionais.

**O que NÃO copiamos:**
- a logo;
- a paleta;
- a fonte;
- as ilustrações e os ícones desenhados pela empresa.

## 1. Conversão de medidas

Os prints têm 1080 px de largura. A tela de referência tem 412 dp, então **1 dp ≈ 2,62 px do print**. Os valores abaixo estão em dp/px CSS. **Passo 1 concluído:** as medidas da §4 foram conferidas por perfil de pixels em `03.jpg`, `05.jpg` e `06.jpg`, e as da junta em quadros do `02.mp4` (720 px ≈ 412 dp, 1 dp ≈ 1,75 px). A tolerância é de ±2 dp. Itens marcados com ✱ foram corrigidos na conferência.

## 2. Tokens (identidade própria, proposta: confirmar em P10)

```css
:root {
  /* fundo e superfícies */
  --bg: #141214;          /* fundo da página */
  --surface: #2A2530;     /* canhoto, cartão Detalhes, modal (corpo) */
  --surface-2: #352F3C;   /* cabeçalho do modal */
  --overlay: rgb(0 0 0 / .6);
  --divider: #4A4352;

  /* texto */
  --text: #F5F2F7;
  --text-2: #B9B1C2;      /* rótulos e valores secundários */

  /* marca */
  --grad-a: #F0573A;      /* bloco Sessão/Sala: gradiente 90° de a para b */
  --grad-b: #C2246E;
  --accent: #F7B267;      /* links, código em destaque, seta, checkbox, botões de texto */
  --tag: #7FE0D0;         /* "2x" e a etiqueta do tipo de ingresso */
  --ok: #3DDC84;          /* linha e texto "Validado" */
  --badge: #4B3F57;       /* selos NACIONAL/INTERNACIONAL e 2D/3D */

  /* classificação indicativa: padrão oficial brasileiro (ClassInd) */
  --ci-L: #0C9447; --ci-10: #0F7DC2; --ci-12: #F8C411;
  --ci-14: #E67824; --ci-16: #DB2827; --ci-18: #1D1815;

  /* forma */
  --r-card: 16px; --r-badge: 4px; --r-modal: 16px;
  --gap-x: 8px;           /* margem lateral do ticket/cartões até a tela */
  --pad: 17px;            /* preenchimento interno */

  /* tipografia: Manrope (auto-hospedada, woff2, 400/600/800) */
  --font: "Manrope", system-ui, sans-serif;
}
```

A fonte da referência **não** é usada. A Manrope foi escolhida por ser geométrica e legível em tamanho pequeno.

## 3. Escala tipográfica (papéis vêm da referência)

| Papel | Exemplo | Tamanho | Peso | Cor |
|---|---|---|---|---|
| Título do cabeçalho | `Código de Busca` + código | 22 | 400 + 800 no código | `--text` |
| Subtítulo | `Apresente este ingresso…` | 16 | 400 | `--text` |
| Nome do cinema | | 14 | 400 | `--text` |
| Nome do filme | | 22 | 600 | `--text` |
| Selo | `14`, `NACIONAL`, `2D` | 13 | 600 | `--text` (texto escuro no selo 12) |
| Rótulo do bloco | `Sessão`, `Sala` | 14 | 400 | `--text` com 80% de opacidade |
| Valor do bloco | `07/11`, `19:20`, `Sala 5` | 22 | 800 | `--text` |
| Rótulo do canhoto | `Ingresso(s)` | 14 | 400 | `--text-2` |
| Valor do canhoto | `2` | 22 | 600 | `--text` |
| Tipo | `2x` + etiqueta `MEIA` | 18 | 600 | `--tag` |
| Título do cartão | `Detalhes do Pedido`, `Cliente` | 22 / 20 | 800 | `--text` |
| Linha rótulo/valor | `Data da compra` / valor | 15 | 400 | rótulo `--text`, valor `--text-2` |
| Código em destaque | | 18 | 800 | `--accent` |
| Texto de ajuda | `Utilize esse código…` | 14 | 400 | `--text-2` |
| `Valor Total` | rótulo e valor | 20 | 800 | `--text` |
| `Total taxa` | | 14 | 400 | `--text-2` |
| Link do rodapé | | 17 | 400 | `--accent` |
| Título do modal | | 22 (✱ até 18 em telas estreitas, para caber em 2 linhas) | 800 | `--text` |
| Item do modal | | 17 ✱ (linha 20) | 400 | `--text-2` |
| Botões do modal e diálogo | `Entendi`, `Prosseguir` | 16 | 600 | `--accent` |

## 4. Inventário e medidas (tela do ingresso)

| # | Elemento | Medidas e regras |
|---|---|---|
| 1 | Cabeçalho | Altura de ~56 (conferido). Seta `←` em `--accent` a 20 da esquerda. Título a 63 da esquerda. Sem fundo. |
| 2 | Subtítulo | Centralizado, ~40 entre os centros do título e do subtítulo. ✱ ~21 do subtítulo ao topo do ticket. |
| 3 | Ticket | Largura da tela − 2×`--gap-x`. Cantos superiores com `--r-card`. |
| 3a | Hero | Altura de ~262. Imagem em `object-fit: cover` com escurecimento linear (`rgb(0 0 0 / .45)`). Sem imagem: `--surface`. |
| 3b | Recorte superior | Semicírculo de ~63 de diâmetro, centralizado, com a cor `--bg`, "mordendo" a borda de cima. |
| 3c | Logo | Canto superior direito, ~38×48, a ~16 do topo e da direita. Branca com 85% de opacidade. **Logo própria (P10).** |
| 3d | Marca DEMO | Logo abaixo da logo: texto `DEMO`, 11 px, peso 800, `letter-spacing: .1em`, `--text` com 70% de opacidade. |
| 3e | Textos do hero | Alinhados à esquerda a 18 da borda do ticket. Ordem de cima para baixo: cinema, filme, selos. ✱ Os selos ficam a ~25 da base do hero. O selo de classificação é quadrado, ~26×26. Os selos de texto têm ~23 de altura. ✱ Espaço de ~6 entre os selos de texto e ~17 depois da classificação. |
| 3f | Bloco em gradiente | Altura de ~180. Duas colunas: a 2ª começa em 50–51% da largura do ticket. Linha 1: Sessão (a data na coluna 1, o horário na coluna 2; o rótulo `Sessão` só na coluna 1). Divisor de 1 px em `rgb(255 255 255 / .25)` com margem lateral de 8. Linha 2: Sala e Assento(s). |
| 4 | Junta / perfuração | **Antes de validar:** uma única fileira de ~16 bolinhas de ~12 de diâmetro, a cada ~23, centralizada na linha onde o gradiente encontra o canhoto. Meio-círculos de ~24 nos dois lados, que também entram na onda de brilho. ✱ Bolinhas de ~13 a cada ~23,5. Meio-círculos laterais de ~28 de diâmetro. ✱ Botão circular de ~104 de diâmetro, centralizado na junta, com fundo `rgb(255 255 255 / .82)` e ícone de mão + seta → (~36) em `--grad-b`. **Depois de validar:** as bolinhas viram o serrilhado em cada borda, círculos `--bg` de ~14 a cada ~24 (a de baixo do gradiente e a de cima do canhoto), com meio-círculos de ~24 nos cantos. A distância entre a base do serrilhado de cima e o topo do de baixo é de ~63. |
| 5 | Canhoto | Altura de ~152. Fundo `--surface`. Cantos inferiores com `--r-card`. Duas colunas. Etiqueta do tipo: borda de 2 px `--tag`, raio de 4, padding de 2×8. ✱ Um tipo longo que não cabe na coluna é **cortado com reticências** dentro da etiqueta (`MEIA ESTUD…` no vídeo), sem quebrar linha. Recorte inferior central igual ao 3b. |
| 6 | Cartão Detalhes | ~10 abaixo do ticket. ✱ Fechado, ~66 de altura. Ícone a ~22 da borda do cartão, textos a 17. Fundo `--surface`, raio `--r-card`, padding `--pad`. Ícone de lista à esquerda do título. Seta à direita, que gira 90° ao abrir (200 ms). As linhas rótulo/valor usam `justify-content: space-between` e ✱ ~35 entre os centros de linhas consecutivas. Divisores de 1 px em `--divider`. |
| 7 | Links | Ícone a ~13 da borda da tela, texto a ~39. ~51 entre os centros dos dois links. |

**Ícones:** usar um conjunto aberto de traço fino (Lucide, em SVG inline): `arrow-left`, `list`, `chevron-right`, `copy`, `user`, `file-text`, `phone`, `circle-check`. A mão, a câmera, a ilustração do modal e a logo são **desenhos próprios** e simples, também inline em `src/ui/icones.js`.

## 5. Modal de instruções (05/06/07)

- Largura da tela − 2×38 ✱. Raio `--r-modal`. Centralizado na vertical.
- Cabeçalho `--surface-2` com ~125 de altura e a ilustração própria centralizada (~80).
- Corpo `--surface`, com padding lateral de 25. Título com 2 linhas no máximo.
- A lista tem altura máxima de ~210 ✱ e rola. Esmaecimento de 24 no topo e na base (máscara com gradiente).
- Rodapé numa linha: checkbox de 20 com borda `--accent`, texto em 2 linhas à esquerda, `Entendi` à direita.

## 6. Diálogo de confirmação (01.png)

- Mesmo contêiner do modal (§5).
- Cabeçalho com o ícone de câmera própria, sem a área colorida alta: ver `01.png`. O topo do diálogo usa `--surface-2`.
- Título de 18, peso 600. Texto de 14 em `--text-2`. Botões alinhados à direita, `Cancelar` e `Prosseguir` em `--accent`, com espaço de 24 entre eles.

## 7. Animações e estados de validação (medidos em `02.mp4`)

Os quadros foram extraídos a 4–20 fps, entre 0 s e 25 s. Os tempos têm precisão de ±0,1 s. Quadros-chave salvos em `../references/quadros/` (`t_2.0s` INTEIRO, `t_21.5s` CARREGANDO_1, `t_22.6s` CONFIRMANDO, `t_23.5s`–`t_24.6s` CARREGANDO_2, `t_25.5s` VALIDADO).

| Estado | O que se vê | Tempo / curva |
|---|---|---|
| INTEIRO | Partes coladas. **Onda de brilho:** cada bolinha varia de `--text` (aceso) a `--bg` (apagado). Um degradê de ~8 bolinhas (aceso → cinza → apagado) corre da **esquerda para a direita** e recomeça. O botão com a mão fica parado no centro. | Ciclo de ~0,9 s, linear, loop infinito, sem pausa. Implementar com uma `animation-delay` escalonada por bolinha (`--i`), sem JS. |
| ARRASTANDO | Nada muda visualmente no vídeo (o botão não acompanha o dedo). P14: opção A, igual ao vídeo. | Limite de 40% da largura (P15) |
| Soltou antes | Continua igual. | n/a |
| CARREGANDO_1 | A mão some e, dentro do botão, aparece um arco de ~270°, traço de ~4, em `--grad-b`, girando. A onda de brilho continua. | Fade da mão em 150 ms · arco por ~1,0 s, 1 volta a cada ~0,8 s, linear |
| CONFIRMANDO | Diálogo §6 com fade-in. Fundo escurecido com `--overlay`. Atrás, o botão volta a mostrar a mão. | 200 ms |
| CARREGANDO_2 | O diálogo some e o arco gira de novo no botão. | Fade-out de 200 ms · arco por ~1,2 s |
| ROMPENDO | O botão some, a onda para, as bolinhas viram o serrilhado das duas bordas e o canhoto (com tudo que está abaixo) desce ~63 abrindo o espaço. | ~400 ms, `ease-out` |
| VALIDADO | Linha tracejada `--ok` (traço ~31, ✱ espaço ~10) de ponta a ponta no espaço aberto, interrompida no centro por `✓ Validado às HH:MM` (16, `--ok`). | Fade-in de 200 ms, junto com o fim do ROMPENDO |

Respeitar `prefers-reduced-motion`: troca os movimentos por fades curtos.

## 8. Checklist de auditoria (o agente de design marca no passo 4 e no passo 9)

**Estrutura**
- [ ] Ordem dos elementos idêntica à §4 (1→7), sem nada a mais ou a menos.
- [ ] Os textos funcionais estão exatamente como em `01-spec-funcional.md §2`, com acentos, maiúsculas e pontuação.
- [ ] Os recortes superior e inferior e a perfuração estão presentes e alinhados.
- [ ] As duas colunas do bloco em gradiente e do canhoto estão alinhadas na mesma linha vertical (50%).

**Marca**
- [ ] Nenhuma logo, cor, fonte, ícone ou ilustração da referência está em uso.
- [ ] A logo própria e a marca `DEMO` estão visíveis no hero, em todos os estados.
- [ ] Os códigos exibidos seguem o formato `02-contratos.md §3`.

**Tokens**
- [ ] Todas as cores vêm de `tokens.css`. Nenhum valor hex fora dele.
- [ ] Toda a tipografia segue a §3.

**Interação**
- [ ] Todos os estados da §7 estão implementados, com os tempos medidos.
- [ ] O cartão Detalhes abre e fecha, com a seta girando.
- [ ] O modal rola por dentro, com esmaecimento. A caixa e "Entendi" funcionam.
- [ ] As áreas de toque têm no mínimo 44 px.

**Telas**
- [ ] Sem corte nem quebra feia em 360, 390 e 412 px de largura.
- [ ] Nome de filme longo (60 caracteres) quebra em até 2 linhas sem empurrar os selos para fora do hero.
- [ ] Muitos assentos (8) quebram linha sem sobrepor nada. Vários tipos (3) ficam um abaixo do outro, e um tipo longo é cortado com reticências.

**Aba de edição:** usa os mesmos tokens e a mesma fonte. Layout de formulário simples, sem elementos decorativos.
