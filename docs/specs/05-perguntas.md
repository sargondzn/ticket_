# Perguntas em aberto

Responda em cada `Resposta:`. As marcadas com 🔒 bloqueiam o passo 1. Os valores em **Proposta** são o que será feito se você só escrever "ok".

---

**P1 🔒: Como chegar na aba de edição?**
A tela do ingresso não pode ganhar elementos novos.
Proposta: abrir pela URL `#/editar` e por um atalho do PWA (pressionar o ícone do app → "Editar ingresso"). Na aba de edição, "Salvar" volta para o ingresso.
Resposta: Faremos assim.

**P2 🔒: Onde publicar?**
O PWA precisa de HTTPS no celular.
Proposta: **GitHub Pages** num repositório seu (gratuito; os dados continuam só no aparelho). A alternativa é só a rede local com certificado (mais trabalhosa). Ver `02-contratos.md §7`.
Resposta: Sim, usaremos o github pages para baixar o pwa.

**P3 🔒: Horário do "Validado às"**
A proposta diz "o horário que passou-se o dedo". Entre o deslize e o "Prosseguir" podem passar segundos ou minutos.
Proposta: usar o momento do deslize (`t_deslize`), como está escrito. A alternativa é o momento do "Prosseguir".
Resposta: Faremos assim.

**P4 🔒: Fonte da imagem de fundo**
Proposta: **TMDB API** (oficial e gratuita). Você cria uma conta em themoviedb.org, gera uma chave de API e cola a chave uma vez na aba de edição. Ela fica salva só no aparelho. Não faremos scraping do site da referência: isso quebra fácil e pode violar os termos de uso.
Resposta: Faremos um scraping do site, eu quero aprender um pouco sobre essa técnica.

**P5: `Ingresso(s)` calculado ou editável?**
Proposta: calculado pela soma das quantidades em "Tipo(s)".
Resposta: Sim.

**P6: Formato dos assentos**
A referência mostra `k 1, k 2` (minúscula e com espaço).
Proposta: exibir exatamente como você digitar, separando por vírgula e espaço.
Resposta: Exibir exatamente como está na referência, pedindo um item de cada vez (qual a fileira? qual o número?)

**P7: O que a seta ← faz?**
Não existe tela anterior no escopo.
Proposta: não faz nada (só visual).
Resposta: Faremos assim.

**P8: "Políticas de troca e cancelamento" e "Central de Ajuda"**
Proposta: os dois ficam visíveis e não fazem nada. Outra opção é abrir uma URL que você define na aba de edição.
Resposta: Faremos assim.

**P9: Retorno ao copiar o código**
A referência não mostra o que acontece.
Proposta: o ícone vira ✓ por 1,5 s. Confirme pelo vídeo ou diga se prefere outra coisa.
Resposta: Faremos da mesma forma que acontece no vídeo.

**P10 🔒: Identidade do app**
Nome, logo e cores próprias. Proposta:
- nome provisório "Cine Demo";
- logo provisória criada pelo agente de design (monograma simples "CD");
- paleta e fonte da `03-spec-design.md §2` (grafite, gradiente coral→magenta, destaque âmbar, fonte Manrope).

Se você já tem nome e cores do seu app futuro, informe aqui.
Resposta: Faremos conforme você disse.

**P11: Posição da marca DEMO**
Proposta: texto pequeno "DEMO" logo abaixo da logo, no hero do ticket (`03 §4 item 3d`).
Resposta:  Certo, faremos assim, mas a marca deve ser editável e removível.

**P12: Vários ingressos?**
Proposta: o app tem **um** ingresso editável por vez, como no escopo. Uma lista de ingressos ficaria fora.
Resposta: Certo, faremos assim, um por vez.

**P13: Vídeo de referência**
Resolvida: o `ffmpeg` foi instalado, os quadros foram extraídos e o fluxo está anotado em `03-spec-design.md §7` e `01-spec-funcional.md §4`.

**P14 🔒: A mão anda ou fica parada?**
Na proposta você descreveu "uma mão com o indicador passando na junta". No vídeo:
- a mão fica **parada** num botão circular no centro;
- quem se move é uma **onda de brilho** nas bolinhas da junta, da esquerda para a direita;
- o botão também não acompanha o dedo durante o deslize.

Opções:
- **A)** igual ao vídeo: mão parada e onda de brilho (é o que está na spec hoje);
- **B)** igual ao vídeo, mas o botão com a mão acompanha o dedo durante o deslize;
- **C)** a mão anda pela junta em loop, como na proposta, além da onda de brilho.

Resposta: Faremos exatamente igual ao vídeo, desconsidere as minhas descrições que não batem com a ideia do vídeo.

**P15: Limite do deslize**
O vídeo não mostra quanto é preciso arrastar.
Proposta: 40% da largura do ticket, para a direita.
Resposta: Faremos assim.
