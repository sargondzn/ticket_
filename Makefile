# Atalhos do projeto.
#   make fundo                → pede o link da página do filme e baixa a imagem de fundo em imagens/
#   make fundo URL="<link>"   → o mesmo, passando o link direto
#   make celular              → link na rede Wi-Fi para o celular baixar as imagens

.PHONY: fundo

fundo:
	@url="$(URL)"; \
	if [ -z "$$url" ]; then printf 'Cole o link da página do filme: '; read -r url; fi; \
	python3 -I tools/buscar_fundo.py "$$url"

# make celular → mostra um link para o celular (mesmo Wi-Fi) baixar as imagens de imagens/
PORTA ?= 8000
.PHONY: celular
celular:
	@python3 -I tools/servir_imagens.py --porta "$(PORTA)"
