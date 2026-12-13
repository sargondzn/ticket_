# Contratos

## 1. Modelo de dados

### 1.1 `Ticket` (um único ingresso)

```ts
type Ticket = {
  codigoBusca: string;        // §3.1
  numeroPedido: string;       // §3.2
  cinema: string;             // "Cine Exemplo - Goiânia"
  filme: {
    titulo: string;
    classificacao: "L" | "10" | "12" | "14" | "16" | "18";
    origem: "NACIONAL" | "INTERNACIONAL";
    formato: "2D" | "3D";
    imagemId: string | null;  // chave no IndexedDB (§2); null = fundo liso
  };
  sessao: {
    data: string;             // ISO "AAAA-MM-DD"; exibido "DD/MM"
    horario: string;          // "HH:MM"
    sala: string;             // exibido como está, ex.: "Sala 5"
    assentos: { fileira: string; numero: string }[]; // exibidos "k 1, k 2" (P6), na ordem cadastrada
  };
  ingressos: { quantidade: number; tipo: string }[]; // tipo em CAIXA ALTA
  pedido: {
    dataCompra: string;       // ISO "AAAA-MM-DDTHH:MM"; exibido "DD/MM/AAAA HH:MM"
    clienteNome: string;
    clienteCelular: string;   // exibido "(DD) NNNNNNNNN"
    totalTaxa: number;        // em centavos
    valorTotal: number;       // em centavos; exibido "R$ 58,88"
    textoPolitica: string;
  };
};
```

### 1.2 `Estado`

```ts
type Estado = {
  validadoEm: string | null;     // ISO com hora; null = não validado
  ocultarInstrucoes: boolean;
};
```

### 1.3 Ticket de exemplo

Criado na primeira abertura. Usa dados fictícios: filme "Filme Exemplo", cinema "Cine Exemplo - Centro", códigos gerados na hora. Nenhum dado pessoal real fica no código.

## 2. Armazenamento

| Chave | Onde | Conteúdo |
|---|---|---|
| `demo.ticket.v1` | localStorage | `Ticket` em JSON |
| `demo.estado.v1` | localStorage | `Estado` em JSON |
| `imagens` / `<imagemId>` | IndexedDB `demo-db`, store `imagens` | `Blob` da imagem (JPEG, até 1280 px de largura) |

- Um único módulo, `store.js`, faz toda a leitura e escrita: `load()`, `save(ticket)`, `getEstado()`, `setEstado(parcial)`, `putImagem(blob) → id`, `getImagemURL(id)`.
- O `.v1` permite migrar o formato no futuro. Se o JSON for inválido, o app recria o ticket de exemplo.

## 3. Geradores (formato próprio, nunca o da referência)

A mesma regra é implementada em `src/lib/codigos.js` (usado pelo app) e em `tools/gerar_codigos.py` (CLI). Os dois passam no mesmo conjunto de exemplos de teste.

### 3.1 Código de busca

- Formato: `DEMO-` seguido de 6 caracteres do alfabeto `ABCDEFGHJKMNPQRSTUVWXYZ23456789` (sem 0/O/1/I/L).
- Regex: `^DEMO-[A-HJKMNP-Z2-9]{6}$`
- Exemplo: `DEMO-K7QX2M`

### 3.2 Nº do pedido

- Formato: `PD` seguido de 14 dígitos decimais.
- Regex: `^PD\d{14}$`
- Exemplo: `PD20261213048217`

### 3.3 Requisitos dos geradores

- Aleatoriedade: `crypto.getRandomValues` (JS) e `secrets` (Python).
- CLI: `python3 tools/gerar_codigos.py [--n 5]` imprime pares `codigo<TAB>pedido`. Só usa a biblioteca padrão.

## 4. Scraper da imagem de fundo (`tools/buscar_fundo.py`)

Exercício de aprendizado de scraping (P4). Roda no computador. Usa só a biblioteca padrão do Python (`urllib`, `html.parser`, `json`, `re`).

**Uso**

```
python3 tools/buscar_fundo.py <url-da-pagina-do-filme> [--saida imagens/]
```

Saída: um arquivo `.jpg` ou `.webp` e, no terminal, o caminho salvo e a URL de origem da imagem.

**Estratégia, em ordem** (o agente documenta no código qual funcionou e por quê):

1. Baixar o HTML da página com um único GET.
2. Procurar dados estruturados embutidos: um `<script>` com JSON (ex.: `__NEXT_DATA__` ou `application/ld+json`). Dentro dele, a imagem horizontal do banner.
3. Se não achar, procurar `background-image: url(...)` no elemento do banner.
4. Se não achar, usar `<meta property="og:image">`. Avisar no terminal que é o plano C, porque pode ser o cartaz, não o fundo.
5. Baixar a imagem escolhida.

**Regras de boa conduta (obrigatórias)**

- Ler o `robots.txt` do site antes (`urllib.robotparser`) e parar com uma mensagem se o caminho for proibido.
- Uma página por execução. Sem rastrear links, sem laço e sem paralelismo.
- `User-Agent` genérico e identificável como script de estudo (ex.: `estudo-scraper/1.0`). Sem se passar por navegador.
- Sem login, cookies ou contorno de bloqueios. Se o site devolver 403 ou 429, o script para e explica.
- As imagens baixadas ficam em `imagens/`, que vai no `.gitignore`. Elas não são publicadas no repositório nem no GitHub Pages.

**Erros:** URL inválida, bloqueio por `robots.txt`, HTTP ≠ 200 e imagem não encontrada geram uma mensagem clara e código de saída ≠ 0.

## 5. Módulo de validação (`src/ui/validacao.js`)

```ts
montarValidacao(raiz: HTMLElement, opts: {
  validadoEm: string | null;
  aoConfirmar: (tDeslize: Date) => void; // grava em Estado.validadoEm
}): { destruir(): void }
```

Encapsula a máquina de estados (`01-spec-funcional.md §4`), os eventos de toque e as animações. Não conhece armazenamento.

## 6. Estrutura de pastas e stack

**Stack:** HTML, CSS e JS puros com módulos ES e **Vite** só para servir e empacotar. O service worker é escrito à mão: um arquivo pequeno, com cache-first dos arquivos do app. Sem framework de UI e sem biblioteca de animação: as animações usam CSS e a Web Animations API.

```
/
├─ index.html
├─ public/
│  ├─ manifest.webmanifest
│  ├─ sw.js
│  ├─ icons/ (192.png, 512.png, maskable-512.png)
│  └─ fonts/ (manrope-latin-wght.woff2 + OFL.txt)
├─ src/
│  ├─ main.js            # registra o SW e faz o roteamento por hash
│  ├─ store.js           # §2
│  ├─ lib/codigos.js     # §3
│  ├─ lib/formato.js     # datas, moeda, celular, assentos
│  ├─ lib/imagem.js      # redimensiona o upload e grava no IndexedDB
│  ├─ ui/icones.js       # SVG inline: ícones Lucide (ISC), mão, câmera, ilustração e logo própria
│  ├─ ui/ingresso.js     # tela do ingresso
│  ├─ ui/instrucoes.js   # modal
│  ├─ ui/validacao.js    # §5
│  ├─ ui/editar.js       # aba de edição
│  └─ styles/ (tokens.css, base.css, ingresso.css, editar.css)
├─ tools/gerar_codigos.py
├─ tools/buscar_fundo.py   # §4
├─ imagens/                # saída do scraper (no .gitignore)
└─ tests/codigos.test.js (node --test)
```

## 7. Publicação

**GitHub Pages** (P2 respondida):

- GitHub Action oficial (`actions/deploy-pages`) roda `npm ci && npm run build` e publica `dist/` a cada push em `main`.
- `vite.config.js` com `base: '/<nome-do-repo>/'`. O manifest e o service worker usam caminhos relativos a esse `base`.
- No celular: abrir `https://<usuario>.github.io/<repo>/` no Chrome e escolher "Instalar app" (ou "Adicionar à tela inicial").

Os dados ficam sempre só no aparelho, em localStorage e IndexedDB.
