// Lê os arquivos de conteudo/. Formato: títulos com #, campos como "- Campo: valor" e parágrafos.
// Campo vazio ou com [PREENCHER] é descartado aqui, então nunca chega ao site.
// Seção com "- Mostrar no site:" só entra se a resposta for "sim".

export interface Secao {
  nivel: number;
  titulo: string;
  campos: Record<string, string>;
  texto: string;
}

export function lerSecoes(markdown: string): Secao[] {
  const secoes: Secao[] = [];
  const ocultas = new Set<Secao>();

  for (const linha of markdown.split(/\r?\n/)) {
    const titulo = linha.match(/^(#+)\s+(.+?)\s*$/);
    if (titulo) {
      secoes.push({ nivel: titulo[1].length, titulo: titulo[2], campos: {}, texto: '' });
      continue;
    }

    const secao = secoes.at(-1);
    const mostrar = linha.match(/^- Mostrar no site:\s*(.*)$/);
    if (secao && mostrar) {
      if (!/^sim\b/i.test(mostrar[1])) ocultas.add(secao);
      continue;
    }

    if (!secao || !linha.trim() || linha.includes('[PREENCHER')) continue;

    if (linha.startsWith('- ')) {
      const campo = linha.match(/^- ([^:]+):\s*(\S.*?)\s*$/);
      if (campo) secao.campos[campo[1]] = campo[2];
    } else {
      secao.texto = `${secao.texto} ${linha.trim()}`.trim();
    }
  }

  return secoes.filter((secao) => !ocultas.has(secao));
}

export function acharSecao(secoes: Secao[], inicio: string): Secao {
  const secao = secoes.find((s) => s.titulo.startsWith(inicio));
  if (!secao) throw new Error(`Não achei a seção "${inicio}" nos arquivos de conteudo/. O título mudou?`);
  return secao;
}

/** As seções logo abaixo de uma seção, até o próximo título do mesmo nível. */
export function subsecoes(secoes: Secao[], inicio: string): Secao[] {
  const mae = acharSecao(secoes, inicio);
  const depois = secoes.slice(secoes.indexOf(mae) + 1);
  const fim = depois.findIndex((secao) => secao.nivel <= mae.nivel);
  return fim === -1 ? depois : depois.slice(0, fim);
}

/** Separa "A, B (x, y), C" em itens, sem cortar as vírgulas que estão entre parênteses. */
export function separarLista(texto: string): string[] {
  const itens: string[] = [];
  let atual = '';
  let aberto = 0;
  for (const letra of texto) {
    if (letra === '(') aberto += 1;
    if (letra === ')') aberto = Math.max(0, aberto - 1);
    if (letra === ',' && aberto === 0) {
      itens.push(atual);
      atual = '';
    } else {
      atual += letra;
    }
  }
  itens.push(atual);
  return itens.map((item) => item.trim()).filter(Boolean);
}

export function maiuscula(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
