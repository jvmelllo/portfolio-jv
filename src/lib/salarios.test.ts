import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lerPessoas, resumirPorCargo, posicaoLog, formatarReais, formatarDiferenca } from './salarios.ts';

const CABECALHO = 'id,genero,cargo,salario,tempo_empresa,escolaridade';

test('lê gênero, cargo e salário de cada linha, inclusive com quebra de linha do Windows', () => {
  const pessoas = lerPessoas(`${CABECALHO}\r\nE1,F,Gerente,100.50,2,Superior\r\nE2,M,Diretor,300,9,Superior\r\n`);
  assert.deepEqual(pessoas, [
    { genero: 'F', cargo: 'Gerente', salario: 100.5 },
    { genero: 'M', cargo: 'Diretor', salario: 300 },
  ]);
});

test('calcula a média de cada grupo e a diferença das mulheres em relação aos homens', () => {
  const [gerente] = resumirPorCargo([
    { genero: 'F', cargo: 'Gerente', salario: 80 },
    { genero: 'F', cargo: 'Gerente', salario: 100 },
    { genero: 'M', cargo: 'Gerente', salario: 100 },
  ]);
  assert.deepEqual(gerente, {
    cargo: 'Gerente',
    mulheres: { salarios: [80, 100], media: 90 },
    homens: { salarios: [100], media: 100 },
    diferenca: -0.1,
  });
});

test('ordena os cargos do menor para o maior salário', () => {
  const cargos = resumirPorCargo([
    { genero: 'F', cargo: 'Diretor', salario: 300 },
    { genero: 'M', cargo: 'Diretor', salario: 300 },
    { genero: 'F', cargo: 'Gerente', salario: 100 },
    { genero: 'M', cargo: 'Gerente', salario: 100 },
  ]);
  assert.deepEqual(cargos.map((c) => c.cargo), ['Gerente', 'Diretor']);
});

test('encurta "Analista Pleno" para "Pleno"', () => {
  const [cargo] = resumirPorCargo([
    { genero: 'F', cargo: 'Analista Pleno', salario: 100 },
    { genero: 'M', cargo: 'Analista Pleno', salario: 100 },
  ]);
  assert.equal(cargo.cargo, 'Pleno');
});

test('na escala logarítmica, a mesma proporção ocupa a mesma distância', () => {
  const escala = { de: 1, ate: 100, inicio: 0, fim: 200 };
  assert.equal(posicaoLog(1, escala), 0);
  assert.equal(posicaoLog(10, escala), 100);
  assert.equal(posicaoLog(100, escala), 200);
});

test('escreve valores no formato brasileiro', () => {
  assert.equal(formatarReais(9504.33), 'R$ 9.504');
  assert.equal(formatarDiferenca(-0.0817), '−8,2%');
  assert.equal(formatarDiferenca(0.0088), '+0,9%');
});

test('os dados reais batem com o README do Monitor de Equidade Salarial', () => {
  const pessoas = lerPessoas(readFileSync('src/dados/equidade-salarial.csv', 'utf8'));
  const cargos = resumirPorCargo(pessoas);
  assert.equal(pessoas.length, 400);
  assert.deepEqual(
    cargos.map((c) => [c.cargo, formatarDiferenca(c.diferenca)]),
    [
      ['Trainee', '+0,9%'],
      ['Júnior', '−6,1%'],
      ['Pleno', '−6,7%'],
      ['Sênior', '−8,2%'],
      ['Supervisor', '−0,5%'],
      ['Coordenador', '−4,9%'],
      ['Especialista', '−10,0%'],
      ['Gerente', '−12,5%'],
      ['Diretor', '−4,0%'],
    ],
  );
});
