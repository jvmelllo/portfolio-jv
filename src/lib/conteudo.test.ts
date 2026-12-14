import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lerSecoes, acharSecao } from './conteudo.ts';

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
