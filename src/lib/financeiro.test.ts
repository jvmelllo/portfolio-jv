import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nomeDoMes, resumoDoMes, situacaoDoPercentual, usoDoOrcamento } from './financeiro.ts';
import { dinheiro } from './formato.ts';

const dados = JSON.parse(readFileSync('src/dados/controle-financeiro.json', 'utf8'));

test('o semáforo segue o app: atenção a partir de 80% e estourado acima de 100%', () => {
  assert.equal(situacaoDoPercentual(79.9), 'ok');
  assert.equal(situacaoDoPercentual(80), 'atencao');
  assert.equal(situacaoDoPercentual(100), 'atencao');
  assert.equal(situacaoDoPercentual(100.1), 'estourado');
});

test('o resumo do mês soma o resultado e a parte de cada categoria nas saídas', () => {
  const r = resumoDoMes({ mes: '2026-11', entradas: 100000, saidas: 150000, gastos: [{ categoria: 'A', total: 90000 }, { categoria: 'B', total: 60000 }] });
  assert.equal(r.resultado, -500);
  assert.deepEqual(r.gastos.map((g) => [g.categoria, g.valor, g.parte]), [['A', 900, 60], ['B', 600, 40]]);
});

test('o uso do orçamento vem em reais, com percentual e situação', () => {
  assert.deepEqual(usoDoOrcamento({ categoria: 'Lazer', limite: 23000, gasto: 21900 }), {
    categoria: 'Lazer', limite: 230, gasto: 219, percentual: 95.21739130434783, situacao: 'atencao',
  });
});

test('escreve o nome do mês', () => {
  assert.equal(nomeDoMes('2026-11'), 'novembro de 2026');
  assert.equal(nomeDoMes('2026-06', true), 'jun');
});

test('dinheiro negativo leva o sinal na frente', () => {
  assert.equal(dinheiro(-407.3), '−R$ 407,30');
});

test('os dados vêm do script de demonstração do app: seis meses e o orçamento do último', () => {
  assert.equal(dados.meses.length, 6);
  for (const m of dados.meses) {
    assert.equal(m.saidas, m.gastos.reduce((soma: number, g: { total: number }) => soma + g.total, 0), m.mes);
  }
  assert.equal(dados.orcamento.mes, dados.meses.at(-1).mes);
  assert.ok(dados.orcamento.itens.length > 0);
});
