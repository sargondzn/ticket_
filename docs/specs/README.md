# Specs: PWA de ingresso com validação por deslize

Ponto de entrada das specs (SDD). A ideia original está em `proposta.md`. As referências visuais e de comportamento estão em `../references/`.

## Objetivo

Construir um PWA mobile, instalável no aparelho, que reproduz **o funcionamento** da tela de ingresso de um app de cinema:

- modal de instruções, que dá para pular;
- ticket com parte destacável;
- deslizar o dedo para validar, com carregamento, confirmação, ticket se rompendo e "Validado às HH:MM";
- Detalhes do Pedido recolhível e os links do rodapé;
- uma aba de edição para mudar todos os dados.

O objetivo é estudar a funcionalidade para o app futuro.

## Regra de marca (vale acima de tudo)

O app **não** copia a identidade visual de nenhuma empresa real. Mesmas funcionalidades, mesma organização da tela, mesmos tipos de elemento e mesmas interações. Mas com:

1. **Marca própria:** nome, logo, paleta e fonte do nosso app. A logo, as cores e a fonte da referência **não** são usadas.
2. **Códigos em formato próprio:** com prefixo `DEMO`, sem imitar o padrão real.
3. **Marca "DEMO" fixa no ticket:** não dá para remover pela aba de edição.

Qualquer pedido de spec, design ou código que contrarie essas três regras está fora de escopo.

## Documentos

| Arquivo | O que define | Quem usa |
|---|---|---|
| `00-roteiro.md` | Passo a passo do desenvolvimento, com portões de aprovação seus | Você e os dois agentes |
| `01-spec-funcional.md` | Telas, fluxos, máquina de estados da validação, aba de edição, critérios de aceite | Agente de código |
| `02-contratos.md` | Modelo de dados, armazenamento, geradores de código, busca de imagem, estrutura de pastas | Agente de código |
| `03-spec-design.md` | Inventário de elementos, tokens de design, medidas, animações, checklist de auditoria | Agente de design |
| `04-agentes.md` | Papel, entradas, saídas e limites de cada agente | Os dois agentes |
| `05-perguntas.md` | Decisões em aberto: **responda antes do passo 1** | Você |

## Como acompanhar

Cada passo do `00-roteiro.md` termina em um **portão**. O agente para, mostra o que fez e só segue quando você escrever `liberado passo N`.
