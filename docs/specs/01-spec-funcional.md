# Spec funcional

Referências: `03.jpg`–`08.jpg` (tela e modal), `01.png` (confirmação), `02.mp4` (fluxo da validação), `09.png` (imagem de fundo a buscar).

## 1. Escopo

**Dentro:**
- tela do ingresso (`#/ingresso`);
- modal de instruções;
- validação por deslize;
- Detalhes do Pedido;
- links do rodapé;
- aba de edição (`#/editar`);
- busca de imagem de fundo;
- PWA instalável e offline.

**Fora:**
- login;
- backend;
- lista de vários ingressos;
- compra e pagamento;
- tela de Políticas de troca e cancelamento;
- tela de Central de Ajuda;
- notificações;
- qualquer elemento que não esteja nas referências.

## 2. Telas

### 2.1 Tela do ingresso (`#/ingresso`), de cima para baixo

1. **Cabeçalho:** seta voltar e o título `Código de Busca <código>`, com o código em negrito. A seta não faz nada. Ver P7.
2. **Subtítulo:** `Apresente este ingresso na bilheteria.`
3. **Ticket, parte principal:**
   - **Hero:**
     - imagem de fundo do filme com opacidade e escurecimento;
     - recorte circular no topo central;
     - logo **do nosso app** no canto superior direito;
     - marca `DEMO`;
     - nome do cinema;
     - nome do filme;
     - selos: classificação indicativa, `NACIONAL`/`INTERNACIONAL`, `2D`/`3D`.
   - **Bloco em gradiente:**
     - `Sessão`, com data `DD/MM` à esquerda e horário `HH:MM` à direita;
     - uma linha divisória;
     - `Sala` e `Assento(s)`.
4. **Junta (perfuração):** fica entre a parte principal e o canhoto. Antes de validar, as duas partes estão coladas. Sobre a junta ficam:
   - uma fileira de bolinhas com uma onda de brilho correndo da esquerda para a direita;
   - um botão circular no centro, com o ícone de mão e seta →.

   Depois de validar, as partes se separam e aparece a linha "Validado". Ver §4 e `03-spec-design.md §7`.
5. **Canhoto:**
   - `Ingresso(s)` com a quantidade total;
   - `Tipo(s) de ingresso(s)` com uma lista de `Nx [TIPO]`, com o tipo numa etiqueta contornada;
   - recorte circular na base central.
6. **Detalhes do Pedido** (cartão recolhível): começa fechado, com a seta para a direita. Aberto, mostra a seta para baixo e:
   - `Código de busca`, com o valor em destaque e o botão copiar;
   - o texto de ajuda: `Utilize esse código para retirar seu ingresso na bilheteria e/ou para abrir chamados no SAC.`;
   - `Data da compra`, como `DD/MM/AAAA HH:MM`;
   - `N° do Pedido`;
   - um divisor;
   - a seção `Cliente`, com ícone: `Nome` e `Celular`;
   - um divisor;
   - `Total taxa`;
   - `Valor Total`, em destaque;
   - um divisor;
   - o texto de política de cancelamento (editável).
7. **Links:**
   - `Políticas de troca e cancelamento`, com ícone de documento. Sem destino: ver P8.
   - `Central de Ajuda`, com ícone de telefone. Sem destino: ver P8.

### 2.2 Modal de instruções

- Abre por cima da tela do ingresso, com fundo escurecido, toda vez que a tela abre. Não abre se "Não mostrar novamente" já foi marcado.
- Cabeçalho com uma ilustração de ingresso (**ilustração própria**).
- Título: `Veja como funciona a retirada pelo aplicativo`.
- A lista numerada abaixo tem **rolagem interna**, com esmaecimento no topo e na base, como em 06/07:
  1. Este é um ingresso virtual no seu aplicativo
  2. Seu ingresso não estará vinculado à sua conta, mas sim ao seu aparelho celular
  3. Você precisa apresentar este ingresso na entrada do cinema
  4. Para usar seu ingresso você precisará destacá-lo no aplicativo do seu aparelho
  5. Destaque seu ingresso apenas quando chegar ao cinema, na frente do bilheteiro
- Rodapé:
  - caixa `Não mostrar novamente`, que só grava quando você toca em "Entendi";
  - botão `Entendi`, que fecha o modal (é o "pular").

### 2.3 Diálogo de confirmação (`01.png`)

- Ícone de câmera de cinema no topo, desenhado do zero (não copiado da referência).
- Título: `Você está no cinema e mostrando seu(s) ingresso(s) ao bilheteiro?`
- Texto: `Ao prosseguir, você já estará usando o seu ingresso e não poderá voltar atrás.`
- Botões em texto: `Cancelar` e `Prosseguir`.

## 3. Aba de edição (`#/editar`)

Formulário simples numa única página, no mesmo tema do app. Os campos seguem o modelo em `02-contratos.md §1`.

| Grupo | Campos |
|---|---|
| Códigos | código de busca, com o botão **Gerar novo**; nº do pedido, com o botão **Gerar novo** |
| Filme | título; classificação (L, 10, 12, 14, 16, 18); origem (Nacional/Internacional); formato (2D/3D) |
| Imagem de fundo | **Enviar do aparelho** (a imagem baixada pelo scraper, §5, ou qualquer outra); prévia |
| Cinema e sessão | nome do cinema; data; horário; sala; assentos: lista em que cada assento pede **Fileira** (ex.: `k`) e **Número** (ex.: `1`), com botões adicionar e remover. Exibição: `fileira número`, separados por `, `, na ordem cadastrada (ex.: `k 1, k 2`) |
| Ingressos | lista de `{quantidade, tipo}`: adicionar e remover; tipos livres, com sugestões MEIA, INTEIRA e MEIA ESTUDANTE. O total em `Ingresso(s)` é calculado. Ver P5. |
| Pedido | data e hora da compra; nome; celular; total da taxa; valor total; texto de política |
| Estado | **Redefinir validação**, que volta ao estado "inteiro"; **Mostrar instruções de novo**, que limpa o "não mostrar" |
| Ações | **Salvar**, que grava e vai para `#/ingresso`; **Descartar** |

Validação do formulário: os campos obrigatórios não podem ficar vazios. Data e hora usam controles nativos (`type=date`, `type=time`). Celular e valores usam máscara simples.

Acesso à aba: ver P1.

## 4. Máquina de estados da validação

Sequência observada em `02.mp4` (20,5 s – 25 s):

```
INTEIRO ──(dedo toca na faixa da junta)──▶ ARRASTANDO
ARRASTANDO ──(soltou antes do limite)──▶ INTEIRO
ARRASTANDO ──(deslizou → além do limite)──▶ CARREGANDO_1   (grava t_deslize = agora)
CARREGANDO_1 ──(~1 s)──▶ CONFIRMANDO                        (abre o diálogo §2.3)
CONFIRMANDO ──Cancelar──▶ INTEIRO                            (descarta t_deslize)
CONFIRMANDO ──Prosseguir──▶ CARREGANDO_2
CARREGANDO_2 ──(~1,2 s)──▶ ROMPENDO
ROMPENDO ──(~0,5 s)──▶ VALIDADO                             (grava validadoEm = t_deslize)
```

- **INTEIRO:** as duas partes coladas. A onda de brilho corre em loop pelas bolinhas da junta, da esquerda para a direita. O botão circular fica fixo no centro com o ícone de mão e seta →. Nada de texto "Validado".
- **ARRASTANDO:** o gesto é um deslize horizontal para a direita sobre a faixa da junta, que começa em qualquer ponto dela. O limite é 40% da largura do ticket. O botão **não se move** junto com o dedo, igual ao vídeo (P14: opção A).
- **CARREGANDO_1:** o ícone da mão some (fade) e, no lugar dele, aparece um arco girando dentro do botão. Não há rede envolvida.
- **CONFIRMANDO:** o diálogo abre por cima. Atrás dele, o botão volta a mostrar a mão.
- **CARREGANDO_2:** o diálogo fecha e o arco gira de novo dentro do botão.
- **ROMPENDO:**
  - o botão some;
  - as bolinhas viram o serrilhado das duas bordas;
  - o canhoto desce, abrindo o espaço da linha "Validado".
- **VALIDADO:** linha tracejada verde com `✓ Validado às HH:MM`. Fica gravado: recarregar a página mantém o estado. Só a aba de edição desfaz.
- **Horário mostrado:** `t_deslize` (P3 respondida). Formato 24h, `HH:MM`, no fuso do aparelho.
- **Cancelar:** o caminho não aparece no vídeo. Ele volta ao INTEIRO, sem animação extra.

## 5. Captura da imagem de fundo (scraper)

P4 respondida: usar scraping, como exercício de aprendizado. O PWA é estático (GitHub Pages) e o navegador bloqueia ler HTML de outro site (CORS). Por isso, **o scraper é um script Python** que roda no computador:

1. `python3 tools/buscar_fundo.py "<URL da página do filme>"` baixa a imagem de fundo do banner (a área marcada em `09.png`) para `imagens/<slug-do-filme>.jpg`.
2. Você passa o arquivo para o celular e usa **Enviar do aparelho** na aba de edição.
3. O app redimensiona a imagem, guarda no IndexedDB e ela funciona offline.

Contrato e regras do scraper: `02-contratos.md §4`.

## 6. Requisitos não funcionais

- **PWA:**
  - instalável (manifest, ícones de 192 e 512, `display: standalone`, orientação retrato);
  - abre offline depois da primeira visita;
  - aba de status com a cor do tema.
- **Leve:**
  - sem framework de UI;
  - JS e CSS somados com no máximo ~40 KB gzip, sem contar a fonte.
- **Organização:** um módulo por responsabilidade (`02-contratos.md §6`).
- **Toque:**
  - áreas clicáveis com no mínimo 44 px;
  - deslize com Pointer Events;
  - `touch-action` configurado para não rolar a página durante o arrasto.
- **Acessibilidade mínima:** botões reais (`<button>`), `aria-expanded` no cartão recolhível, e foco preso dentro do modal e do diálogo.
- Larguras-alvo de 360–430 px em retrato.

## 7. Critérios de aceite

1. Instalar pelo navegador do celular gera um ícone na tela inicial, que abre sem barra do navegador e funciona em modo avião.
2. Ao abrir, o modal aparece. "Entendi" fecha. Com "Não mostrar novamente" marcado, ele não volta depois de recarregar.
3. Soltar o dedo antes do limite devolve o ticket ao estado inicial, sem diálogo.
4. Passar do limite mostra o carregamento e depois o diálogo. "Cancelar" volta ao inicial.
5. "Prosseguir" anima o rompimento e mostra `Validado às HH:MM`, com o horário do deslize. Recarregar mantém.
6. Detalhes do Pedido abre e fecha, com a seta girando. O botão copiar copia o código e dá um retorno visual. Ver P9.
7. Qualquer campo alterado em `#/editar` aparece igual em `#/ingresso` depois de salvar.
8. "Gerar novo" produz códigos válidos pelo contrato `§3`.
9. O scraper baixa a imagem de fundo de 3 páginas de filme diferentes. A imagem enviada aparece no ticket offline.
10. A marca `DEMO` e a logo própria aparecem sempre no ticket.
11. O checklist de design (`03-spec-design.md §8`) está 100% marcado.
