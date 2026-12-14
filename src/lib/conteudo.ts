// Lê os arquivos de conteudo/. Formato: títulos com #, campos como "- Campo: valor" e parágrafos.
// Campo vazio ou com [PREENCHER] é descartado aqui, então nunca chega ao site.

export interface Secao {
  nivel: number;
  titulo: string;
  campos: Record<string, string>;
  texto: string;
}

export function lerSecoes(markdown: string): Secao[] {
  const secoes: Secao[] = [];

  for (const linha of markdown.split(/\r?\n/)) {
    const titulo = linha.match(/^(#+)\s+(.+?)\s*$/);
    if (titulo) {
      secoes.push({ nivel: titulo[1].length, titulo: titulo[2], campos: {}, texto: '' });
      continue;
    }

    const secao = secoes.at(-1);
    if (!secao || !linha.trim() || linha.includes('[PREENCHER')) continue;

    if (linha.startsWith('- ')) {
      const campo = linha.match(/^- ([^:]+):\s*(\S.*?)\s*$/);
      if (campo) secao.campos[campo[1]] = campo[2];
    } else {
      secao.texto = `${secao.texto} ${linha.trim()}`.trim();
    }
  }

  return secoes;
}

export function acharSecao(secoes: Secao[], inicio: string): Secao {
  const secao = secoes.find((s) => s.titulo.startsWith(inicio));
  if (!secao) throw new Error(`Não achei a seção "${inicio}" nos arquivos de conteudo/. O título mudou?`);
  return secao;
}
