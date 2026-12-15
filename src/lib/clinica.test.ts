import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aplicarVacina, contarSituacoes, novoEstado, reenviarPendencias, type Estado } from './clinica.ts';

const comGoverno = (estado: Estado, modo: Estado['modo']): Estado => ({ ...estado, modo });

test('com o governo no ar, a vacina é confirmada na hora e ganha protocolo', () => {
  const e = aplicarVacina(novoEstado());
  assert.equal(e.comunicacoes[0].situacao, 'CONFIRMADA');
  assert.equal(e.comunicacoes[0].protocolo, 'GOV-0001');
  assert.equal(e.comunicacoes[0].tentativas, 1);
  assert.equal(e.registrosNoGoverno, 1);
});

test('com o governo fora do ar, a vacina fica pendente e é regularizada no reenvio', () => {
  let e = aplicarVacina(comGoverno(novoEstado(), 'fora'));
  assert.equal(e.comunicacoes[0].situacao, 'PENDENTE');
  assert.equal(e.registrosNoGoverno, 0);
  e = reenviarPendencias(comGoverno(e, 'normal'));
  assert.equal(e.comunicacoes[0].situacao, 'CONFIRMADA');
  assert.equal(e.comunicacoes[0].tentativas, 2);
  assert.equal(e.registrosNoGoverno, 1);
});

test('com o governo lento, ele grava mas a resposta se perde; o reenvio não duplica', () => {
  let e = aplicarVacina(comGoverno(novoEstado(), 'lento'));
  assert.equal(e.comunicacoes[0].situacao, 'ENVIADA');
  assert.equal(e.registrosNoGoverno, 1, 'o governo já gravou');
  e = reenviarPendencias(comGoverno(e, 'normal'));
  assert.equal(e.comunicacoes[0].situacao, 'CONFIRMADA');
  assert.equal(e.registrosNoGoverno, 1, 'a repetição devolve o mesmo protocolo');
  assert.equal(e.comunicacoes[0].protocolo, 'GOV-0001');
  assert.match(e.ultimoEvento, /já tinha/);
});

test('o reenvio para na primeira resposta de governo fora do ar, como no sistema', () => {
  let e = comGoverno(novoEstado(), 'fora');
  e = aplicarVacina(aplicarVacina(e));
  e = reenviarPendencias(e);
  assert.deepEqual(e.comunicacoes.map((c) => c.tentativas), [2, 1]);
});

test('depois de 5 tentativas automáticas, a comunicação vira falha', () => {
  let e = aplicarVacina(comGoverno(novoEstado(), 'fora'));
  for (let i = 0; i < 10; i++) e = reenviarPendencias(e);
  assert.equal(e.comunicacoes[0].situacao, 'FALHA');
  assert.equal(e.comunicacoes[0].tentativas, 5);
});

test('conta as comunicações por situação', () => {
  let e = aplicarVacina(novoEstado());
  e = aplicarVacina(comGoverno(e, 'fora'));
  assert.deepEqual(contarSituacoes(e), { CONFIRMADA: 1, PENDENTE: 1, ENVIADA: 0, FALHA: 0 });
});

test('cada vacina leva o nome de um animal fictício, em rodízio', () => {
  let e = novoEstado();
  for (let i = 0; i < 7; i++) e = aplicarVacina(e);
  assert.equal(e.comunicacoes[0].animal, e.comunicacoes[6].animal);
  assert.notEqual(e.comunicacoes[0].animal, e.comunicacoes[1].animal);
});
