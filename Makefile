# Atalhos do projeto.
#   make fundo                → pede o link da página do filme e baixa a imagem de fundo em imagens/
#   make fundo URL="<link>"   → o mesmo, passando o link direto

.PHONY: fundo

fundo:
	@url="$(URL)"; \
	if [ -z "$$url" ]; then printf 'Cole o link da página do filme: '; read -r url; fi; \
	python3 -I tools/buscar_fundo.py "$$url"
