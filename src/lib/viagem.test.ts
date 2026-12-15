import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calcularViagem, consumoDoPercurso, dinheiro, numero } from './viagem.ts';

const dados = JSON.parse(readFileSync('src/dados/calculadora.json', 'utf8'));
const fiesta = { cidade: 11.4, estrada: 13.9 };

test('o consumo misto é a média harmônica da cidade e da estrada, como no app', () => {
  assert.equal(consumoDoPercurso(fiesta, 'cidade'), 11.4);
  assert.equal(consumoDoPercurso(fiesta, 'estrada'), 13.9);
  assert.ok(Math.abs(consumoDoPercurso(fiesta, 'misto') - 12.5266) < 0.001);
});

test('repete o resultado do print do app: 26 km, misto, R$ 6,50', () => {
  const r = calcularViagem({ km: 26, consumo: consumoDoPercurso(fiesta, 'misto'), preco: 6.5, idaEVolta: false });
  assert.equal(dinheiro(r.combustivel), 'R$ 13,49');
  assert.equal(numero(r.litros, 2), '2,08');
  assert.equal(dinheiro(r.porKm), 'R$ 0,52');
  assert.equal(r.pedagio, 0);
  assert.equal(r.total, r.combustivel);
});

test('na ida e volta a distância dobra', () => {
  const ida = calcularViagem({ km: 50, consumo: 10, preco: 6, idaEVolta: false });
  const volta = calcularViagem({ km: 50, consumo: 10, preco: 6, idaEVolta: true });
  assert.equal(volta.distancia, 100);
  assert.equal(volta.combustivel, ida.combustivel * 2);
});

test('pedágio de mão dupla conta duas vezes na ida e volta; o de um sentido, uma vez', () => {
  const dupla = { tarifa: 14.7, umSentido: false };
  const unica = { tarifa: 6.6, umSentido: true };
  const base = { km: 10, consumo: 10, preco: 6 };
  assert.equal(calcularViagem({ ...base, idaEVolta: true, praca: dupla }).pedagio, 29.4);
  assert.equal(calcularViagem({ ...base, idaEVolta: true, praca: unica }).pedagio, 6.6);
  assert.equal(calcularViagem({ ...base, idaEVolta: false, praca: dupla }).pedagio, 14.7);
});

test('os dados copiados do app têm o Fiesta 2014 e só praças com tarifa', () => {
  assert.deepEqual([dados.veiculo.cidade, dados.veiculo.estrada], [11.4, 13.9]);
  assert.ok(dados.pracas.length > 5);
  for (const p of dados.pracas) assert.ok(p.tarifa > 0 && p.nome, p.id);
});
