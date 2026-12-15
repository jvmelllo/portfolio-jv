import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { lerProjetos } from './projetos.ts';

const projeto = (campos: string, titulo = '## 1. Projeto') => lerProjetos(`# Projetos\n\n${titulo}\n${campos}\n`)[0];

test('lê só as seções numeradas e tira o número do nome', () => {
  const projetos = lerProjetos('# Projetos\n## 1. Monitor\n- Resumo: a\n## 2. Calculadora (RJ)\n- Resumo: b\n## Em construção: PRF\n- Resumo: c\n');
  assert.deepEqual(projetos.map((p) => p.nome), ['Monitor', 'Calculadora (RJ)']);
});

test('projeto com pergunta é principal', () => {
  assert.equal(projeto('- Pergunta: Quanto custa?').principal, true);
  assert.equal(projeto('- Resumo: um jogo').principal, false);
});

test('mostra os detalhes em ordem fixa, com maiúscula, e pula os que faltam', () => {
  const { detalhes } = projeto('- Meu papel: projeto individual\n- Tecnologias: Python\n- Contexto: [PREENCHER]');
  assert.deepEqual(detalhes, [
    ['Ferramentas', 'Python'],
    ['Meu papel', 'Projeto individual'],
  ]);
});

test('começa o resumo com maiúscula', () => {
  assert.equal(projeto('- Resumo: jogo de pênaltis').resumo, 'Jogo de pênaltis');
});

test('separa o endereço do link da observação entre parênteses', () => {
  const { links } = projeto('- Repositório: https://github.com/a\n- Demo: https://a.app/ (pode levar 30 segundos para abrir)');
  assert.deepEqual(links, [
    { texto: 'Abrir demonstração', url: 'https://a.app/', observacao: 'pode levar 30 segundos para abrir' },
    { texto: 'Ver código', url: 'https://github.com/a', observacao: undefined },
  ]);
});

test('lê a imagem com descrição e legenda', () => {
  const { imagem } = projeto('- Imagem: tela.png\n- Descrição da imagem: Tela inicial.\n- Legenda da imagem: Dados fictícios.');
  assert.deepEqual(imagem, { arquivo: 'tela.png', descricao: 'Tela inicial.', legenda: 'Dados fictícios.' });
});

test('projeto com imagem por preencher fica sem imagem', () => {
  assert.equal(projeto('- Imagem: [PREENCHER] (print do jogo)').imagem, undefined);
});

test('avisa quando a imagem não tem descrição para leitor de tela', () => {
  assert.throws(() => projeto('- Imagem: tela.png', '## 1. Jogo'), /Jogo.*Descrição da imagem/);
});

test('separa as funcionalidades por ponto e vírgula, com maiúscula, e pula as vazias', () => {
  const { funcionalidades } = projeto('- Funcionalidades: rota: distância e tempo; combustível: custo da viagem; ;');
  assert.deepEqual(funcionalidades, ['Rota: distância e tempo', 'Combustível: custo da viagem']);
  assert.deepEqual(projeto('- Resumo: um jogo').funcionalidades, []);
});

test('lê o gráfico que ocupa o lugar da imagem', () => {
  assert.equal(projeto('- Gráfico: salarios').grafico, 'salarios');
  assert.equal(projeto('- Gráfico: calculadora').grafico, 'calculadora');
  assert.equal(projeto('- Gráfico: financeiro').grafico, 'financeiro');
  assert.equal(projeto('- Gráfico: clinica').grafico, 'clinica');
  assert.equal(projeto('- Resumo: um jogo').grafico, undefined);
  assert.equal(projeto('- Gráfico: [PREENCHER]').grafico, undefined);
});

test('avisa quando o gráfico não existe', () => {
  assert.throws(() => projeto('- Gráfico: pizza', '## 1. Painel'), /Painel.*pizza.*salarios/);
});

test('avisa quando o projeto tem imagem e gráfico ao mesmo tempo', () => {
  assert.throws(
    () => projeto('- Gráfico: salarios\n- Imagem: tela.png\n- Descrição da imagem: Tela.', '## 1. Painel'),
    /Painel.*imagem.*gráfico/,
  );
});

test('o card mostra área, selos e as três primeiras ferramentas', () => {
  const p = projeto('- Pergunta: Quanto?\n- Área: Análise de dados\n- Tecnologias: Python, pandas, SciPy, Streamlit\n- Demo: https://a.app/');
  assert.equal(p.area, 'Análise de dados');
  assert.deepEqual(p.selos, ['Demo online']);
  assert.deepEqual(p.ferramentasCurtas, ['Python', 'pandas', 'SciPy']);
  assert.equal(p.emGrupo, false);
});

test('projeto em grupo sem demonstração leva os selos "Em grupo" e "Só código"', () => {
  const p = projeto('- Contexto: projeto em grupo da faculdade\n- Repositório: https://github.com/a');
  assert.equal(p.emGrupo, true);
  assert.deepEqual(p.selos, ['Em grupo', 'Só código']);
  const jogo = projeto('- Contexto: projeto em grupo\n- Jogar: https://itch.io/a\n- Repositório: https://github.com/a');
  assert.deepEqual(jogo.selos, ['Em grupo', 'Jogar no navegador']);
});

test('lê as barras do card com o valor e o tamanho relativo ao maior', () => {
  const { barras } = projeto('- Barras do card: Diferença média: 13,7%; No mesmo cargo: 6,3%');
  assert.deepEqual(barras, [
    { rotulo: 'Diferença média', valor: '13,7%', tamanho: 100 },
    { rotulo: 'No mesmo cargo', valor: '6,3%', tamanho: (6.3 / 13.7) * 100 },
  ]);
  assert.deepEqual(projeto('- Resumo: um jogo').barras, []);
  assert.throws(() => projeto('- Barras do card: Diferença: muita', '## 1. Painel'), /Painel.*Barras do card/);
});

test('os projetos reais estão completos e as imagens existem', () => {
  const projetos = lerProjetos(readFileSync('conteudo/projetos.md', 'utf8'));
  assert.deepEqual(projetos.map((p) => [p.nome, p.principal]), [
    ['Monitor de Equidade Salarial', true],
    ['Controle Financeiro', true],
    ['Calculadora de gasto veicular (RJ)', true],
    ['Sistema de Clínica Veterinária', false],
    ['Penalty Shootout', false],
  ]);
  for (const p of projetos) {
    assert.ok(p.links.length > 0, `${p.nome} sem link`);
    assert.ok(p.area, `${p.nome}: preencha "Área", que aparece no card`);
    assert.ok(p.barras.length > 0 || p.grafico || p.imagem, `${p.nome}: o card precisa de uma prévia`);
    if (p.imagem) assert.ok(existsSync(`conteudo/arquivos/projetos/${p.imagem.arquivo}`), `falta ${p.imagem.arquivo}`);
  }
  // Controle Financeiro e Calculadora listam o que o app faz, no fim do bloco.
  for (const p of projetos.filter((p) => ['Controle Financeiro', 'Calculadora de gasto veicular (RJ)'].includes(p.nome))) {
    assert.ok(p.funcionalidades.length >= 4 && p.funcionalidades.length <= 6, `${p.nome}: liste de 4 a 6 funcionalidades`);
    for (const item of p.funcionalidades) assert.match(item, /^[^:]+: .+/, `${p.nome}: "${item}" precisa do formato Termo: descrição`);
    assert.ok(p.imagem || p.grafico, `${p.nome} precisa de imagem ou de uma parte do app`);
  }
  // Cada parte do app desenhada pelo site pertence a um projeto só.
  assert.deepEqual(
    projetos.filter((p) => p.grafico).map((p) => [p.nome, p.grafico]),
    [
      ['Monitor de Equidade Salarial', 'salarios'],
      ['Controle Financeiro', 'financeiro'],
      ['Calculadora de gasto veicular (RJ)', 'calculadora'],
      ['Sistema de Clínica Veterinária', 'clinica'],
    ],
  );
  for (const p of projetos.filter((p) => !p.principal)) {
    const detalhes = Object.fromEntries(p.detalhes);
    assert.match(detalhes.Contexto, /em grupo/, `${p.nome} precisa dizer que foi em grupo`);
    assert.ok(detalhes['Meu papel'], `${p.nome} precisa dizer o papel`);
  }
});
