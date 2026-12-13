// Leitor de robots.txt do scraper (02-contratos.md §4), testado sem rede.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const ROBOTS = `User-Agent: *
Disallow: */filtro
Disallow: /*?*city=ingresso
Allow: /filtro-liberado$

User-Agent: estudo-scraper
Disallow: /so-para-o-estudo

User-Agent: Mediapartners-Google
`;

function decidir(texto, caminhos) {
  const py = `
import json, sys
sys.path.insert(0, 'tools')
sys.dont_write_bytecode = True
import buscar_fundo as b
texto, caminhos = json.loads(sys.stdin.read())
regras = b.regras_robots(texto)
print(json.dumps([max(((len(p), a) for a, p in regras if b.casa(p, c)), default=(0, True))[1] for c in caminhos]))`;
  return JSON.parse(execFileSync('python3', ['-I', '-c', py], { input: JSON.stringify([texto, caminhos]), encoding: 'utf8' }));
}

test('curingas * e $ e a regra mais longa vencendo', () => {
  const geral = ROBOTS.replace(/User-Agent: estudo-scraper[\s\S]*?\n\n/, '');
  const casos = {
    '/sao-paulo/filtro': false,
    '/filme/vingadora': true,
    '/filme/x?city=ingresso': false,
    '/filme/x?city=sao-paulo': true,
    '/filtro-liberado': true,
    '/filtro-liberado/2': false,
  };
  assert.deepEqual(decidir(geral, Object.keys(casos)), Object.values(casos));
});

test('o grupo do nosso agente tem prioridade sobre o "*"', () => {
  assert.deepEqual(decidir(ROBOTS, ['/so-para-o-estudo', '/sao-paulo/filtro']), [false, true]);
});

test('robots.txt sem regras libera tudo', () => {
  assert.deepEqual(decidir('', ['/qualquer']), [true]);
});
