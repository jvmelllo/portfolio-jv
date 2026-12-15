import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { escreverPeriodo, lerFormacao } from './formacao.ts';

test('escreve o período da linha do tempo', () => {
  assert.equal(escreverPeriodo({ 'Período': '2020 a 2023' }), '2020 – 2023');
  assert.equal(escreverPeriodo({ 'Início': 'janeiro de 2024', 'Previsão de conclusão': 'dezembro de 2027' }), '2024 – 2027');
  assert.equal(escreverPeriodo({ 'Período': 'segundo semestre de 2025' }), '2º sem. 2025');
  assert.equal(escreverPeriodo({ 'Período': 'primeiro semestre de 2026' }), '1º sem. 2026');
  assert.equal(escreverPeriodo({ 'Período': 'março de 2026' }), 'Março de 2026');
});

const md = `# Formação
- Apresentação: Do começo ao agora.

## Sistemas de Informação
- Instituição: Universidade X
- Situação: interrompido
- Período: 2020 a 2023

Uma frase solta.

## Sistemas de Informação
- Instituição: Centro Y
- Situação: cursando
- Início: janeiro de 2024
- Previsão de conclusão: dezembro de 2027
- Disciplinas em destaque: Dados; IA

## Pesquisa e extensão: Projeto Z
- O que é: projeto de extensão, um aplicativo
- Onde: laboratório W
- Situação: concluído
- Período: segundo semestre de 2025
- Carga horária: 80 horas de extensão e 40 horas de pesquisa
- Contexto: projeto em grupo
- Meu papel: estudante pesquisador
`;

test('lê cada etapa com tipo, selos, local e detalhes', () => {
  const { apresentacao, itens } = lerFormacao(md);
  assert.equal(apresentacao, 'Do começo ao agora.');
  assert.deepEqual(itens[0], {
    tipo: 'Graduação', nome: 'Sistemas de Informação', periodo: '2020 – 2023', selos: ['Interrompido'], atual: false,
    local: 'Universidade X', descricao: 'Uma frase solta.', disciplinas: [], cargas: [], papel: undefined,
  });
  assert.equal(itens[1].atual, true);
  assert.deepEqual(itens[1].selos, ['Cursando']);
  assert.equal(itens[1].local, 'Centro Y · início em janeiro de 2024, previsão de conclusão em dezembro de 2027');
  assert.deepEqual(itens[1].disciplinas, ['Dados', 'IA']);
  assert.deepEqual(itens[2], {
    tipo: 'Pesquisa e extensão', nome: 'Projeto Z', periodo: '2º sem. 2025', selos: ['Concluído', 'Em grupo'], atual: false,
    local: 'Laboratório W', descricao: 'Projeto de extensão, um aplicativo.', disciplinas: [],
    cargas: ['80 horas de extensão', '40 horas de pesquisa'], papel: 'Estudante pesquisador',
  });
});

test('a formação real segue a ordem do tempo e tem apresentação', () => {
  const { apresentacao, itens } = lerFormacao(readFileSync('conteudo/formacao.md', 'utf8'));
  assert.ok(apresentacao);
  assert.deepEqual(itens.map((i) => i.periodo), ['2020 – 2023', '2024 – 2027', '2º sem. 2025']);
  assert.deepEqual(itens.map((i) => i.selos), [['Interrompido'], ['Cursando'], ['Concluído', 'Em grupo']]);
  assert.equal(itens.filter((i) => i.atual).length, 1);
});
