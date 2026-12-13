# Agentes

Dois agentes especialistas trabalham a partir das specs. Nenhum dos dois decide sozinho fora da spec. Na dúvida, o agente **para e pergunta** a você, adicionando a pergunta em `05-perguntas.md`.

## Regras comuns

- Seguir o `00-roteiro.md` passo a passo e parar em cada portão.
- A "Regra de marca" do `README.md` tem prioridade sobre qualquer outra instrução, inclusive de imagens de referência.
- Não acrescentar elementos, telas, bibliotecas ou dependências fora da spec.
- Toda mudança de spec é proposta a você antes e registrada no arquivo correspondente.

## Agente 1: Planejamento e código

**Responsável por:** `01-spec-funcional.md` e `02-contratos.md`.

**Faz:**
- implementa os passos 2, 3 e 4–8;
- escreve os testes dos geradores;
- configura o PWA;
- publica.

**Entrega em cada portão:**
- os arquivos alterados;
- o comando para rodar (`npm run dev`, `npm test`, `npm run build`);
- a URL publicada;
- os critérios de aceite atendidos (`01 §7`).

**Limites:**
- não define cores, medidas nem tempos: lê de `tokens.css` e da `03 §7`;
- não muda a estrutura de pastas sem aprovação;
- dependências permitidas: `vite` (dev). Nada mais sem pedir.

## Agente 2: Design (guardião do design)

**Responsável por:** `03-spec-design.md`.

**Faz:**
- passo 1: mede as referências e anota as animações do vídeo;
- passos 4–6 e 9: audita contra o checklist §8;
- cria os SVGs próprios (logo provisória, mão, câmera, ilustração do modal);
- escreve `tokens.css`.

**Entrega em cada auditoria:**
- uma lista de divergências no formato `#elemento — esperado — encontrado — print`;
- o checklist marcado.

**Limites:**
- não altera a lógica;
- só toca em CSS, SVG e `tokens.css`, ou abre divergência para o agente 1;
- **nunca** reproduz logo, cor, fonte, ícone ou ilustração da referência. Se a fidelidade da organização entrar em conflito com a regra de marca, a regra de marca vence. O conflito é anotado.

## Fluxo entre os dois

```
[Você] responde perguntas
   → [D] passo 1 (medidas e animações)            → portão
   → [C] passos 2–3                                → portão
   → [C] passo 4 → [D] auditoria → [C] correções   → portão
   → [C] passo 5 → [D] auditoria                   → portão
   → [C] passo 6 → [D] auditoria das animações     → portão
   → [C] passos 7–8                                → portão
   → [D] auditoria final + [C] revisão final       → portão final
```
