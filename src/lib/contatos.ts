// Ajudas para os contatos de conteudo/perfil.md: escrever o telefone e achar o nome de usuário num endereço.

function soDigitos(telefone: string): string {
  const digitos = telefone.replace(/\D/g, '');
  // Aceita o número com o código do país (55) na frente.
  return digitos.length >= 12 && digitos.startsWith('55') ? digitos.slice(2) : digitos;
}

function conferir(telefone: string): string {
  const digitos = soDigitos(telefone);
  if (!/^\d{10,11}$/.test(digitos)) {
    throw new Error(`O WhatsApp "${telefone}" precisa ter o DDD e o número, só dígitos. Exemplo: 21999999999.`);
  }
  return digitos;
}

/** (21) 99249-5450, ou (21) 2233-4455 para telefone fixo. */
export function formatarTelefone(telefone: string): string {
  const digitos = conferir(telefone);
  const ddd = digitos.slice(0, 2);
  const numero = digitos.slice(2);
  const corte = numero.length - 4;
  return `(${ddd}) ${numero.slice(0, corte)}-${numero.slice(corte)}`;
}

/** Link que abre a conversa no WhatsApp. */
export function linkWhatsApp(telefone: string): string {
  return `https://wa.me/55${conferir(telefone)}`;
}

/** O último pedaço do endereço de um perfil: github.com/jvmelllo → jvmelllo. */
export function nomeDeUsuario(endereco: string): string | undefined {
  try {
    const partes = new URL(endereco).pathname.split('/').filter(Boolean);
    return partes.at(-1);
  } catch {
    return undefined;
  }
}

/** https://www.linkedin.com/in/jo%C3%A3o-x/ → linkedin.com/in/joão-x, para ler e copiar. */
export function enderecoLegivel(endereco: string): string {
  try {
    const url = new URL(endereco);
    const caminho = decodeURIComponent(url.pathname).replace(/\/+$/, '');
    return `${url.hostname.replace(/^www\./, '')}${caminho}`;
  } catch {
    return endereco;
  }
}
