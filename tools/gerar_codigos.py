#!/usr/bin/env python3
"""Gera códigos de busca e números de pedido (02-contratos.md §3).

Mesma regra de src/lib/codigos.js.
Uso: python3 tools/gerar_codigos.py [--n 5]
Saída: uma linha por par, "codigo<TAB>pedido".
"""
import argparse
import secrets

ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"  # sem 0/O/1/I/L


def gerar_codigo_busca() -> str:
    return "DEMO-" + "".join(secrets.choice(ALFABETO) for _ in range(6))


def gerar_numero_pedido() -> str:
    return "PD" + "".join(secrets.choice("0123456789") for _ in range(14))


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--n", type=int, default=1, help="quantidade de pares (padrão: 1)")
    args = parser.parse_args()
    if args.n < 1:
        parser.error("--n precisa ser 1 ou mais")
    for _ in range(args.n):
        print(f"{gerar_codigo_busca()}\t{gerar_numero_pedido()}")


if __name__ == "__main__":
    main()
