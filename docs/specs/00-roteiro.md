# Roteiro de desenvolvimento (passo a passo com portões)

Legenda: **[C]** agente de código · **[D]** agente de design · **[Você]** sua aprovação.

Nenhum passo começa sem o anterior aprovado. Em cada portão, o agente entrega:

- o que mudou (arquivos);
- como testar (comando ou URL);
- prints, quando houver UI;
- os itens do checklist marcados.

---

### Passo 0: Responder as perguntas
- **[Você]** Responde `05-perguntas.md`. As respostas ficam anotadas no próprio arquivo.
- **Portão:** todas as perguntas marcadas como "bloqueia passo 1" respondidas.

### Passo 1: Auditoria de referência (sem código): feito, aguardando sua aprovação
- O fluxo do vídeo já está anotado em `03-spec-design.md §7`.
- **[D]** Confere as medidas aproximadas (`~`) da §4 nos prints 03–08 e no vídeo (`ffmpeg -i 02.mp4 -vf fps=10 q_%03d.png`) e ajusta o que divergir.
- **Portão:** você confere se o fluxo anotado bate com o vídeo.

### Passo 2: Esqueleto do projeto e PWA
- **[C]** Cria o projeto conforme `02-contratos.md §6`:
  - manifest, service worker, ícones;
  - roteamento por hash (`#/ingresso`, `#/editar`).
- **[C]** Publica no destino escolhido em `05-perguntas.md`.
- **Portão:** você instala o PWA no celular e ele abre offline numa tela em branco com o nome do app.

### Passo 3: Dados e geradores
- **[C]** Implementa:
  - o modelo e o armazenamento (`02-contratos.md §1–2`);
  - os geradores (`§3`), em JS e no script Python, com testes de formato;
  - o ticket de exemplo (`§1.3`).
- **Portão:** os testes dos geradores passam, e `python tools/gerar_codigos.py` imprime códigos válidos.

### Passo 4: Tela do ingresso (estática, sem validação)
- **[C]** Monta a tela completa no estado "não validado":
  - cabeçalho;
  - ticket com hero, bloco em gradiente e canhoto;
  - Detalhes do Pedido recolhível;
  - links do rodapé.
- **[D]** Audita contra o checklist `03-spec-design.md §8` e devolve a lista de divergências.
- **Portão:** zero divergências abertas. Você confere no celular.

### Passo 5: Modal de instruções
- **[C]** Implementa o modal, com rolagem interna, "Não mostrar novamente" e "Entendi".
- **[D]** Audita.
- **Portão:** você confere a abertura, o pulo e a persistência do "não mostrar".

### Passo 6: Validação por deslize (núcleo do estudo)
- **[C]** Implementa a máquina de estados (`01-spec-funcional.md §4`):
  - mão animada;
  - deslize com limite;
  - carregamento;
  - confirmação;
  - ticket se rompendo;
  - "Validado às HH:MM".
- **[D]** Audita o tempo e as curvas das animações contra o vídeo.
- **Portão:** você valida no celular. Confere o cancelamento, a confirmação, o horário gravado e o estado após recarregar.

### Passo 7: Aba de edição
- **[C]** Implementa `#/editar`:
  - todos os campos;
  - regerar os códigos;
  - imagem por upload ou busca;
  - redefinir a validação;
  - salvar.
- **Portão:** você edita tudo pelo celular e vê o reflexo na tela do ingresso.

### Passo 8: Scraper da imagem de fundo
- **[C]** Implementa `tools/buscar_fundo.py` (`02-contratos.md §4`). O código explica, em comentários curtos, cada técnica usada (HTML, JSON embutido, CSS, meta tags), porque o objetivo é aprender.
- **Portão:** você roda o script em 3 páginas de filme diferentes, envia as imagens pelo celular e vê cada uma no ticket.

### Passo 9: Auditoria final e entrega
- **[D]** Roda o checklist completo nas duas abas, em retrato, em 360 px e 412 px de largura.
- **[C]** Revisa o código contra os critérios de aceite (`01-spec-funcional.md §7`) e remove o que não é usado.
- **Portão final:** você aprova.
