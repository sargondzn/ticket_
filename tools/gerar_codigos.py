#!/usr/bin/env python3
"""Gera códigos de busca e números de pedido (02-contratos.md §3).

Mesma regra de src/lib/codigos.js.
Uso: python3 tools/gerar_codigos.py [--n 5]
Saída: uma linha por par, "codigo<TAB>pedido".
"""
import argparse
import secrets

DIGITOS = "0123456789"
LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
MINUSCULAS_E_DIGITOS = "abcdefghijklmnopqrstuvwxyz0123456789"


def _sortear(alfabeto: str, n: int) -> str:
    return "".join(secrets.choice(alfabeto) for _ in range(n))


def gerar_codigo_busca() -> str:
    """Formato NNNLLNNNL (N = dígito, L = letra maiúscula)."""
    return _sortear(DIGITOS, 3) + _sortear(LETRAS, 2) + _sortear(DIGITOS, 3) + _sortear(LETRAS, 1)


def gerar_numero_pedido() -> str:
    """16 caracteres entre letras minúsculas e dígitos."""
    return _sortear(MINUSCULAS_E_DIGITOS, 16)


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
