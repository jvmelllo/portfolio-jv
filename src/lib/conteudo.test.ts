import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lerSecoes, acharSecao, separarLista, subsecoes } from './conteudo.ts';

test('separa as seções pelo título e guarda o nível', () => {
  const secoes = lerSecoes('# Cursos\n\n## Em destaque\n\n### Excel\n- Emissor: PUC-Rio\n');
  assert.deepEqual(
    secoes.map((s) => [s.nivel, s.titulo]),
    [[1, 'Cursos'], [2, 'Em destaque'], [3, 'Excel']],
  );
});

test('lê os campos no formato "- Campo: valor"', () => {
  const [secao] = lerSecoes('# Excel\n- Emissor: PUC-Rio\n- Carga horária: 30 horas\n');
  assert.deepEqual(secao.campos, { Emissor: 'PUC-Rio', 'Carga horária': '30 horas' });
});

test('mantém os dois-pontos que fazem parte do valor', () => {
  const [secao] = lerSecoes('# Contatos\n- GitHub: https://github.com/jvmelllo\n');
  assert.equal(secao.campos.GitHub, 'https://github.com/jvmelllo');
});

test('ignora campo com [PREENCHER], mesmo com observação junto', () => {
  const [secao] = lerSecoes('# Perfil\n- Nome: João\n- Foto: [PREENCHER] (colocar em arquivos/)\n- [PREENCHER] nome, emissor\n');
  assert.deepEqual(secao.campos, { Nome: 'João' });
});

test('ignora campo vazio', () => {
  const [secao] = lerSecoes('# Curso\n- Emissor: AWS\n- Carga horária:\n- Link: \n');
  assert.deepEqual(secao.campos, { Emissor: 'AWS' });
});

test('junta as linhas de um parágrafo em um texto só', () => {
  const [secao] = lerSecoes('# Sobre mim\nCurso Sistemas\nde Informação.\n');
  assert.equal(secao.texto, 'Curso Sistemas de Informação.');
});

test('lê arquivo com quebra de linha do Windows', () => {
  const [secao] = lerSecoes('# Perfil\r\n- Nome: João\r\n');
  assert.equal(secao.titulo, 'Perfil');
  assert.equal(secao.campos.Nome, 'João');
});

test('acha a seção pelo começo do título, sem depender da observação entre parênteses', () => {
  const secoes = lerSecoes('# Perfil\n## Sobre mim (rascunho, reescreva)\nOi.\n');
  assert.equal(acharSecao(secoes, 'Sobre mim').texto, 'Oi.');
});

test('avisa qual seção está faltando', () => {
  assert.throws(() => acharSecao(lerSecoes('# Perfil\n'), 'Contatos'), /Contatos/);
});

test('nenhum [PREENCHER] escapa dos arquivos reais de conteudo/', () => {
  for (const nome of ['perfil', 'formacao', 'projetos', 'cursos-e-certificacoes']) {
    const secoes = lerSecoes(readFileSync(`conteudo/${nome}.md`, 'utf8'));
    assert.ok(secoes.some((s) => Object.keys(s.campos).length > 0), `${nome}.md não tem nenhum campo lido`);
    for (const { titulo, campos, texto } of secoes) {
      assert.ok(!JSON.stringify({ titulo, campos, texto }).includes('PREENCHER'), `${nome}.md, seção "${titulo}"`);
    }
  }
});

test('o perfil real tem nome e título', () => {
  const perfil = acharSecao(lerSecoes(readFileSync('conteudo/perfil.md', 'utf8')), 'Perfil');
  assert.equal(perfil.campos.Nome, 'João Vitor Mello');
  assert.match(perfil.campos['Título'], /análise de dados e BI/);
});

test('descarta a seção inteira quando "Mostrar no site" não é sim', () => {
  const titulos = (valor: string) =>
    lerSecoes(`# Formação\n## UFU\n- Período: 2020\n- Mostrar no site: ${valor}\n## IBMR\n- Situação: cursando\n`).map((s) => s.titulo);
  assert.deepEqual(titulos('não'), ['Formação', 'IBMR']);
  assert.deepEqual(titulos('[PREENCHER] (sim ou não)'), ['Formação', 'IBMR']);
  assert.deepEqual(titulos(''), ['Formação', 'IBMR']);
  assert.deepEqual(titulos('sim'), ['Formação', 'UFU', 'IBMR']);
});

test('"Mostrar no site" é instrução, não vira campo', () => {
  const [secao] = lerSecoes('# UFU\n- Mostrar no site: sim\n- Período: 2020\n');
  assert.deepEqual(secao.campos, { Período: '2020' });
});

test('lista só as subseções que pertencem à seção', () => {
  const secoes = lerSecoes('# Cursos\n## Em destaque\n### Excel\n### Power BI\n## Ver mais\n### LGPD\n');
  assert.deepEqual(subsecoes(secoes, 'Em destaque').map((s) => s.titulo), ['Excel', 'Power BI']);
  assert.deepEqual(subsecoes(secoes, 'Ver mais').map((s) => s.titulo), ['LGPD']);
});

test('separa uma lista por vírgulas sem cortar o que está entre parênteses', () => {
  assert.deepEqual(separarLista('Power BI, SQL (MySQL, Postgres), Python'), ['Power BI', 'SQL (MySQL, Postgres)', 'Python']);
  assert.deepEqual(separarLista('  Excel ,Python,  '), ['Excel', 'Python']);
  assert.deepEqual(separarLista(''), []);
});

test('as habilidades reais viram itens e o primeiro grupo é dados', () => {
  const habilidades = acharSecao(lerSecoes(readFileSync('conteudo/perfil.md', 'utf8')), 'Habilidades').campos;
  const [primeiro, ...outros] = Object.entries(habilidades);
  assert.equal(primeiro[0], 'Dados');
  assert.ok(separarLista(primeiro[1]).includes('Python'));
  for (const [grupo, lista] of outros) assert.ok(separarLista(lista).length > 0, grupo);
});

test('o fim da lista de certificados existe e não está vazio', () => {
  const secoes = lerSecoes(readFileSync('conteudo/cursos-e-certificacoes.md', 'utf8'));
  assert.equal(acharSecao(secoes, 'Encerramento').campos.Texto, 'entre outros conhecimentos');
});

test('a formação real mostra o IBMR e o Ânima Social', () => {
  const secoes = lerSecoes(readFileSync('conteudo/formacao.md', 'utf8')).filter((s) => s.nivel === 2);
  const ibmr = secoes.find((s) => s.campos['Instituição'] === 'Centro Universitário IBMR')!;
  const ufu = secoes.findIndex((s) => s.campos['Instituição']?.includes('UFU'));
  assert.ok(ufu !== -1 && ufu < secoes.indexOf(ibmr), 'a UFU vem antes do IBMR, em ordem de tempo');
  assert.ok(ibmr.campos['Início'] && ibmr.campos['Previsão de conclusão']);
  assert.ok(secoes.some((s) => s.titulo.includes('Ânima Social')));
});

test('os certificados reais em destaque têm emissor, data e link de verificação', () => {
  const secoes = lerSecoes(readFileSync('conteudo/cursos-e-certificacoes.md', 'utf8'));
  const destaque = subsecoes(secoes, 'Em destaque');
  const mais = subsecoes(secoes, 'Ver mais');
  assert.ok(destaque.length > 0 && mais.length > 0);
  for (const { titulo, campos } of destaque) assert.ok(campos.Emissor && campos.Data && campos.Link, titulo);
  for (const { titulo, campos } of mais) assert.ok(campos.Emissor && campos.Data, titulo);
});
