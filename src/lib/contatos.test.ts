import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lerSecoes, acharSecao } from './conteudo.ts';
import { enderecoLegivel, formatarTelefone, linkWhatsApp, nomeDeUsuario } from './contatos.ts';

test('escreve o celular com DDD no formato brasileiro', () => {
  assert.equal(formatarTelefone('21992495450'), '(21) 99249-5450');
});

test('escreve o telefone fixo com 8 dígitos', () => {
  assert.equal(formatarTelefone('2122334455'), '(21) 2233-4455');
});

test('aceita o número já escrito com símbolos e com o código do país', () => {
  assert.equal(formatarTelefone('(21) 99249-5450'), '(21) 99249-5450');
  assert.equal(formatarTelefone('+55 21 99249-5450'), '(21) 99249-5450');
});

test('o link do WhatsApp leva o código do país, uma vez só', () => {
  assert.equal(linkWhatsApp('21992495450'), 'https://wa.me/5521992495450');
  assert.equal(linkWhatsApp('+55 (21) 99249-5450'), 'https://wa.me/5521992495450');
});

test('avisa quando o número não tem DDD e dígitos suficientes', () => {
  assert.throws(() => formatarTelefone('992495450'), /WhatsApp.*DDD/);
  assert.throws(() => linkWhatsApp('123'), /WhatsApp.*DDD/);
});

test('tira o nome de usuário do endereço do perfil', () => {
  assert.equal(nomeDeUsuario('https://github.com/jvmelllo'), 'jvmelllo');
  assert.equal(nomeDeUsuario('https://github.com/jvmelllo/'), 'jvmelllo');
  assert.equal(nomeDeUsuario('isto não é um endereço'), undefined);
});

test('o WhatsApp real do perfil está em um formato que o site entende', () => {
  const contatos = acharSecao(lerSecoes(readFileSync('conteudo/perfil.md', 'utf8')), 'Contatos').campos;
  assert.ok(contatos.WhatsApp, 'falta "- WhatsApp:" em conteudo/perfil.md');
  assert.match(formatarTelefone(contatos.WhatsApp), /^\(\d{2}\) 9?\d{4}-\d{4}$/);
});

test('escreve o endereço do perfil sem https, www, barra final nem códigos de acento', () => {
  assert.equal(
    enderecoLegivel('https://www.linkedin.com/in/jo%C3%A3o-vitor-mello-689940213/'),
    'linkedin.com/in/joão-vitor-mello-689940213',
  );
  assert.equal(enderecoLegivel('https://github.com/jvmelllo'), 'github.com/jvmelllo');
  assert.equal(enderecoLegivel('isto não é um endereço'), 'isto não é um endereço');
});
