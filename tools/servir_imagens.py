#!/usr/bin/env python3
"""Mostra as imagens de imagens/ para o celular baixar pela rede Wi-Fi.

Uso: python3 tools/servir_imagens.py [--porta 8000]
Abre uma página com um botão "Baixar" por imagem. Funciona só enquanto estiver rodando
(Ctrl+C para parar) e só para aparelhos na mesma rede. Só a pasta imagens/ fica visível.
"""
import argparse
import functools
import html
import shutil
import socket
import subprocess
import sys
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PASTA = Path(__file__).resolve().parent.parent / "imagens"
EXTENSOES = {".webp", ".jpg", ".jpeg", ".png"}


def ip_da_rede() -> str:
    # Descobre o IP do computador no Wi-Fi. UDP não envia nada ao "conectar": só escolhe a rota.
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        try:
            s.connect(("192.0.2.1", 1))
            return s.getsockname()[0]
        except OSError:
            return "127.0.0.1"


def pagina() -> bytes:
    imagens = sorted(p for p in PASTA.iterdir() if p.suffix.lower() in EXTENSOES)
    itens = "".join(
        f'<li><img src="{urllib.parse.quote(p.name)}" alt=""><a href="{urllib.parse.quote(p.name)}?baixar=1" download>'
        f"Baixar {html.escape(p.name)}</a></li>"
        for p in imagens
    ) or "<li>Nenhuma imagem ainda. Rode <b>make fundo</b> no computador.</li>"
    return f"""<!doctype html><html lang="pt-BR"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Imagens de fundo</title>
<style>
  body {{ margin: 0; padding: 16px; font: 16px system-ui, sans-serif; background: #141214; color: #f5f2f7; }}
  ul {{ list-style: none; padding: 0; display: grid; gap: 16px; }}
  img {{ display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px 8px 0 0; }}
  a {{ display: block; padding: 14px; text-align: center; font-weight: 600; color: #141214; background: #f7b267;
       border-radius: 0 0 8px 8px; text-decoration: none; word-break: break-all; }}
</style>
<h1>Imagens de fundo</h1>
<p>Toque em <b>Baixar</b>. A imagem vai para a pasta Downloads; no editor do app, use "Enviar do aparelho".</p>
<ul>{itens}</ul></html>""".encode()


AVISO_HTTPS = (
    "\n  O celular tentou abrir em HTTPS, e este servidor só fala HTTP.\n"
    "  No celular, digite o endereço começando com http:// (sem o s).\n"
    "  Se o Chrome avisar que a conexão não é segura, toque em \"Continuar para o site\".\n"
)


class Servidor(SimpleHTTPRequestHandler):
    avisou_https = False

    def handle_one_request(self):
        # Todo pedido HTTPS começa com o byte 0x16 (início do "aperto de mão" TLS).
        # Em vez de responder com erro ilegível, avisamos no terminal (uma vez) e fechamos.
        if self.rfile.peek(1)[:1] == b"\x16":
            if not Servidor.avisou_https:
                Servidor.avisou_https = True
                print(AVISO_HTTPS)
            self.close_connection = True
            return
        super().handle_one_request()

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            corpo = pagina()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(corpo)))
            self.end_headers()
            self.wfile.write(corpo)
            return
        super().do_GET()

    def end_headers(self):
        # Link com ?baixar=1: o celular salva o arquivo em vez de só abrir a imagem.
        partes = urllib.parse.urlsplit(getattr(self, "path", "") or "")  # pedido malformado não tem path
        if "baixar=1" in partes.query:
            nome = Path(urllib.parse.unquote(partes.path)).name
            self.send_header("Content-Disposition", f"attachment; filename*=UTF-8''{urllib.parse.quote(nome)}")
        super().end_headers()

    def list_directory(self, path):  # nada de listar pastas: só a página acima
        self.send_error(404)

    def log_message(self, formato, *args):
        caminho = urllib.parse.unquote(getattr(self, "path", "") or "")
        if caminho:
            print(f"  celular pediu: {caminho}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--porta", type=int, default=8000)
    args = parser.parse_args()
    sys.stdout.reconfigure(line_buffering=True)  # link aparece na hora, mesmo com a saída redirecionada
    PASTA.mkdir(exist_ok=True)

    handler = functools.partial(Servidor, directory=str(PASTA))
    try:
        servidor = ThreadingHTTPServer(("0.0.0.0", args.porta), handler)
    except OSError:
        print(f"Erro: a porta {args.porta} já está em uso. Tente: make celular PORTA=8001", file=sys.stderr)
        return 1

    link = f"http://{ip_da_rede()}:{args.porta}/"
    print("\nNo celular (mesmo Wi-Fi do computador), abra no Chrome, digitando com http:// no começo:\n")
    print(f"    {link}\n")
    print('Se aparecer "conexão não segura", toque em "Continuar para o site" (é a sua rede de casa).\n')
    if shutil.which("qrencode"):
        subprocess.run(["qrencode", "-t", "ANSIUTF8", link])
    print("Ctrl+C para parar.\n")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nParado.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
