Eu quero desenvolver um aplicativo de ingressos para cinema. É um app mobile que eu quero subir em PWA  e conseguir rodar no meu aparelho. Ele é fortemente inspirado no funcionamento do app do ingresso.com. Meu objetivo é testar uma feature que o app deles tem e quero implementar de modo bem similar ao que eles possuem para ver se é implementável no meu futuro app.

Eu te mandei algumas referências de como eu quero o meu app local. Vou explicar os elementos que existem na aba e como ela funciona, além de explicar exatamente o que eu quero ter de acesso como administrador.

Antes de abrir a aba de validação, você pode olhar na referência que ele abre uma parte com algumas observações, essa parte deve estar ali e deve ser possível pular.

No topo, ele possui um código de busca, o qual deve ser aleatoriamente gerado por você, por meio de um script em python que gere a mesma proporção e distribuição de letras e números, seguindo o padrão de caixa alta e fonte. Abaixo, teremos o texto que deve ser o mesmo “Apresente este ingresso na bilheteria.”.

O principal da aba é uma espécie de ticket, o qual possui no fundo, com certa opacidade a imagem do filme que irá ser visto. Ele possui uma logo no canto superior direito, a qual deve ser preservada. Possui os detalhes de nome do cinema, nome do filme, classificação indicativa, se é nacional ou internacional, se é 2d ou 3d.

Abaixo, preservaremos a mesma cor da referência, na qual terá a data da sessão, horário, uma linha, número da sala e assento(s), seguindo exatamente a mesma lógica e distribuição que apresentada na referência.

Descendo um pouco mais, podemos ver que existe uma parte destacável do bilhete/ticket, o qual diz o número de ingressos e os tipos de ingresso. No nosso exemplo, ao invés de ter o texto de validado, nós iremos juntar as duas partes do ticket, de modo que haja uma animação de uma mão com o indicador passando na junta entre as partes. Quero que, ao deslizar o dedo, eu seja capaz de ver a animação do ticket se rompendo/dividindo e só então apareça o validado (sendo o horário que aparece o horário que realmente passou-se o dedo e fez-se a separação). Daí para baixo, manteremos os mesmos padrões, com acesso ao detalhe do pedido, um botão de políticas de troca e cancelamento (ainda não temos essa parte) e um de central de ajuda.	

Na parte de detalhes de pedido, iremos ter exatamente as mesmas informações distribuídas, com o mesmo design e itens.

Meu objetivo é que eu consiga localmente, no meu dispositivo, editar e personalizar todas as informações da aba que desenvolvermos. Então eu serei capaz de gerar novos códigos de busca e número de pedido aleatórios, serei capaz de escolher o nome do filme, da sessão, a foto do cartaz, o tipo de ingresso, o local do cinema, todas essas informações que são mutáveis de acordo com a compra eu conseguirei mudar pelo meu próprio aplicativo. Ou seja, terei uma aba exatamente como te descrevi e terei uma aba que me possibilita mudar as informações, como eu pedi.

Eu tenho a referência de um vídeo que mostra como a página deve funcionar e o que você deve reproduzir para o nosso experimento. Pelo vídeo você consegue ver que ele deixa a opção de passar o dedo e quando passa ele carrega, depois pergunta se confirma o uso do ingresso e depois marca o ingresso como validado. 

Você ainda deve criar algum modo de fazer um scraping/crawler, de acordo com o que for mais eficiente para que consiga capturar a imagem que aparece no fundo dos filmes, essa será a imagem que vamos usar na nossa aba.

Restrições: você deve se ater 100% à paleta de cores, ao design, às fontes, à disposição dos elementos, dos ícones, dos clicáveis etc. Deve buscar gerar um app intuitivo de usar para que eu faça o teste dessa feature. Você não deve criar nada que não esteja no nosso escopo, a intenção é se ater ao máximo dentro do que temos. Não invente nada novo, não mude nenhuma fonte, não mude paleta de cores, nem design, não acrescente elementos que não estejam na referência e não deixe nada que eu dei de referência de fora. 

Você vai escrever as specs para que um agente faça exatamente esse projeto e consiga fazer o deploy para que eu consiga rodar localmente por meio de um pwa. Todas as guardrails estão listadas, o que eu quero está listado e deve ser atendido da maneira mais limpa e menos pesada possível, com o mínimo de código e com o máximo de organização.

Você vai gerar dentro da spec um passo a passo para que eu acompanhe e vá liberando, em que cada passo diz respeito a uma etapa do desenvolvimento.

Você vai gerar uma spec de design, cujo objetivo é ter tudo de design auditado, revisado e anotado, para que nada saia do escopo, o objetivo é fazer uma aba idêntica à que temos de referência, mas eu serei capaz de fazer as edições. Lembrando que isso é para efeito de estudo de feature e para que eu teste a implementação no meu app no futuro. 

Logo, teremos dois agentes especialista, baseando-nos nas specs: o que faz o planejamento e o código e o que garante que o design será exatamente o mesmo.

Caso haja qualquer dúvida, me pergunte, nunca tome a decisão de forma displicente e fora de escopo.

Guie-se por SDD e gere as specs, os contratos e as perguntas que sejam necessárias. Deixe um passo a passo para que eu saiba o que está sendo feito.


