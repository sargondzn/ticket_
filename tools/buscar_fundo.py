#!/usr/bin/env python3
"""Baixa a imagem de fundo (banner horizontal) de um filme a partir da página dele.

Exercício de estudo de scraping (02-contratos.md §4). Só biblioteca padrão.
Uso:   python3 tools/buscar_fundo.py https://www.ingresso.com/filme/<slug> [--saida imagens/]
Saída: o arquivo salvo e a URL de origem da imagem.

O que se aprende aqui, camada por camada:
  1. robots.txt  — o que o site permite que robôs acessem. Lido aqui à mão, seguindo o RFC 9309,
                   porque o urllib.robotparser do Python não entende os curingas * e $.
  2. HTML        — ler a página e extrair dados estruturados: JSON-LD e meta tags (html.parser).
  3. API         — muitos sites modernos (como este, feito em Next.js) não trazem tudo no HTML:
                   o navegador busca os dados depois, numa API. Abrindo os arquivos JS da página
                   achamos os endpoints usados e o nome do tipo de imagem ("PosterHorizontal").
                   Primeiro o slug da URL vira o id do filme; depois o filme é buscado pelo id.
  4. Plano C     — sem a API, a meta tag og:image dá ao menos o cartaz (vertical).
"""
import argparse
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

USER_AGENT = "estudo-scraper/1.0 (projeto pessoal de estudo)"  # honesto: não finge ser navegador
API = "https://api-content.ingresso.com"  # achada nos arquivos JS da página do filme
PASTA_PADRAO = Path(__file__).resolve().parent.parent / "imagens"  # fica no .gitignore


class Parada(Exception):
    """Erro esperado: o script explica e para (código de saída 1)."""


class NaoEncontrado(Parada):
    """HTTP 404: o endereço não existe. Na API, quer dizer "não há filme com esse slug/id"."""


# --- 1. robots.txt ---------------------------------------------------------

def regras_robots(texto: str) -> list[tuple[bool, str]]:
    """Regras (permite?, padrão) do grupo que vale para nós: o nosso agente ou, se não houver, o "*"."""
    grupos, agentes, regras, lendo_agentes = [], [], [], False
    for linha in texto.splitlines():
        chave, _, valor = linha.split("#")[0].partition(":")
        chave, valor = chave.strip().lower(), valor.strip()
        if chave == "user-agent":
            if not lendo_agentes:  # começa um grupo novo
                agentes, regras = [], []
                grupos.append((agentes, regras))
            agentes.append(valor.lower())
            lendo_agentes = True
        elif chave in ("allow", "disallow"):
            lendo_agentes = False
            if valor:  # "Disallow:" vazio não proíbe nada
                regras.append((chave == "allow", valor))
    nosso = USER_AGENT.split("/")[0].lower()
    for alvo in (nosso, "*"):
        achadas = [r for ags, rs in grupos if alvo in ags for r in rs]
        if achadas or any(alvo in ags for ags, _ in grupos):
            return achadas
    return []


def casa(padrao: str, caminho: str) -> bool:
    # "*" = qualquer sequência; "$" no fim = fim do caminho. O resto é literal e casa pelo início.
    regex = re.escape(padrao).replace(r"\*", ".*")
    if regex.endswith(r"\$"):
        regex = regex[:-2] + "$"
    return re.match(regex, caminho) is not None


def permitido(url: str) -> bool:
    partes = urllib.parse.urlsplit(url)
    robots_url = f"{partes.scheme}://{partes.netloc}/robots.txt"
    # Baixado com o NOSSO User-Agent: alguns servidores recusam o agente padrão do Python.
    pedido = urllib.request.Request(robots_url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(pedido, timeout=20) as resposta:
            texto = resposta.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as e:
        # RFC 9309: 4xx (ex.: 404) = sem regras, tudo permitido. Exceção prática: 401/403 = proibido.
        # 5xx = servidor com problema: por segurança, tudo proibido.
        return e.code not in (401, 403) and 400 <= e.code < 500
    caminho = partes.path or "/"
    if partes.query:
        caminho += "?" + partes.query
    # A regra mais específica (padrão mais longo) vence; empate favorece Allow.
    melhor = max(
        ((len(p), permite) for permite, p in regras_robots(texto) if casa(p, caminho)),
        default=(0, True),
    )
    return melhor[1]


def baixar(url: str) -> bytes:
    if not permitido(url):
        raise Parada(f"O robots.txt do site não permite acessar {url}.")
    pedido = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(pedido, timeout=20) as resposta:
            return resposta.read()
    except urllib.error.HTTPError as e:
        if e.code in (403, 429):
            raise Parada(f"O site recusou o acesso (HTTP {e.code}). Respeitamos o bloqueio: tente mais tarde.")
        if e.code == 404:
            raise NaoEncontrado(f"HTTP 404 (não existe): {url}.")
        raise Parada(f"HTTP {e.code} ao acessar {url}.")
    except urllib.error.URLError as e:
        raise Parada(f"Sem conexão com {url}: {e.reason}.")


# --- 2. HTML: JSON-LD e meta tags ------------------------------------------

class LeitorDePagina(HTMLParser):
    """Percorre o HTML guardando o og:image e os blocos <script type="application/ld+json">."""

    def __init__(self):
        super().__init__()
        self.og_image = None
        self.json_ld = []
        self._dentro_ld = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and a.get("property") == "og:image":
            self.og_image = a.get("content")
        self._dentro_ld = tag == "script" and a.get("type") == "application/ld+json"

    def handle_data(self, data):
        if self._dentro_ld:
            try:
                self.json_ld.append(json.loads(data))
            except json.JSONDecodeError:
                pass

    def handle_endtag(self, tag):
        if tag == "script":
            self._dentro_ld = False

    def titulo_do_filme(self):
        # JSON-LD (schema.org) é o "cartão de visita" da página para buscadores: traz o tipo Movie.
        for bloco in self.json_ld:
            for item in bloco.get("@graph", [bloco]):
                if item.get("@type") == "Movie":
                    return item.get("name")
        return None


# --- 3. API de conteúdo -----------------------------------------------------

# Não usamos a busca por texto (/v0/events/search/<slug>): ela devolve filmes parecidos antes do
# filme exato. Com "duna-parte-3", o filme só aparecia na posição 39, e o script caía no cartaz.

def ler_json(url: str):
    """GET na API. Devolve None se o filme não existe (404, ou 204 = resposta vazia)."""
    try:
        corpo = baixar(url)
    except NaoEncontrado:
        return None
    return json.loads(corpo) if corpo.strip() else None


def id_do_filme(slug: str):
    # O mesmo pedido que a página do filme faz no navegador: slug ("urlKey") -> dados do filme.
    # "home" é o parceiro (partnership) que o site usa para ele mesmo.
    filme = ler_json(f"{API}/v0/events/url-key/{urllib.parse.quote(slug)}/partnership/home")
    return filme.get("id") if filme else None


def fundo_pelo_id(id_filme: str):
    filme = ler_json(f"{API}/v0/events/{urllib.parse.quote(id_filme)}")
    for imagem in (filme or {}).get("images", []):
        if imagem.get("type") == "PosterHorizontal":
            return imagem["url"]
    return None


# --- Programa ---------------------------------------------------------------

def slug_da_url(url: str) -> str:
    partes = urllib.parse.urlsplit(url)
    caminho = [p for p in partes.path.split("/") if p]
    if partes.scheme != "https" or len(caminho) != 2 or caminho[0] != "filme":
        raise Parada("Use o endereço da página do filme, no formato https://www.ingresso.com/filme/<nome-do-filme>.")
    return caminho[1]


def main() -> int:
    sys.stdout.reconfigure(line_buffering=True)  # mensagens na ordem certa, mesmo com saída redirecionada
    parser = argparse.ArgumentParser(description="Baixa a imagem de fundo de um filme.")
    parser.add_argument("url", help="endereço da página do filme")
    parser.add_argument("--saida", type=Path, default=PASTA_PADRAO, help="pasta de destino (padrão: imagens/)")
    args = parser.parse_args()

    try:
        slug = slug_da_url(args.url)
        pagina_url = urllib.parse.urlunsplit(urllib.parse.urlsplit(args.url)._replace(query="", fragment=""))

        leitor = LeitorDePagina()
        leitor.feed(baixar(pagina_url).decode("utf-8", errors="replace"))
        print(f"Filme: {leitor.titulo_do_filme() or slug}")

        id_filme = id_do_filme(slug)
        imagem_url = fundo_pelo_id(id_filme) if id_filme else None
        if id_filme:
            print(f"Id do filme: {id_filme}")
        if imagem_url:
            print("Fonte: API de conteúdo (PosterHorizontal = banner de fundo).")
        elif not leitor.titulo_do_filme():
            raise Parada("Filme não encontrado: confira o endereço da página.")
        elif leitor.og_image:
            imagem_url = leitor.og_image
            print("Aviso: fundo horizontal não encontrado; usando og:image, que costuma ser o cartaz (vertical).")
        else:
            raise Parada("Nenhuma imagem encontrada nesta página.")

        extensao = Path(urllib.parse.urlsplit(imagem_url).path).suffix or ".jpg"
        destino = args.saida / f"{slug}{extensao}"
        args.saida.mkdir(parents=True, exist_ok=True)
        destino.write_bytes(baixar(imagem_url))
    except Parada as e:
        print(f"Erro: {e}", file=sys.stderr)
        return 1

    print(f"Salvo em: {destino}")
    print(f"Origem:   {imagem_url}")
    print("\nPara baixar direto no celular: abra o link de Origem no navegador dele,")
    print('segure o dedo na imagem e escolha "Baixar imagem".')
    return 0


if __name__ == "__main__":
    sys.exit(main())
