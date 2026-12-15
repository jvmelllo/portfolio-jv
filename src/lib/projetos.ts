// Transforma conteudo/projetos.md nos projetos do site.
// Entra só o que tem número no título ("## 1. Nome"). Com "Pergunta", o projeto é principal: card menor em cima, com a pergunta como título.
import { lerSecoes, maiuscula, separarLista } from './conteudo.ts';

export interface Link {
  texto: string;
  url: string;
  observacao?: string;
}

export interface Imagem {
  arquivo: string;
  descricao: string;
  legenda?: string;
}

// Gráficos desenhados pelo próprio site que podem ocupar o lugar da imagem do projeto.
const GRAFICOS = ['salarios', 'financeiro', 'calculadora', 'clinica'] as const;
export type Grafico = (typeof GRAFICOS)[number];

export interface Barra {
  rotulo: string;
  valor: string;
  /** Comprimento da barra, de 0 a 100, em relação à maior. */
  tamanho: number;
}

export interface Projeto {
  nome: string;
  /** Tipo de projeto, escrito no card: "Análise de dados", "Jogo"... */
  area?: string;
  emGrupo: boolean;
  /** Etiquetas do card e do modal: "Em grupo", "Demo online", "Jogar no navegador" ou "Só código". */
  selos: string[];
  /** As três primeiras ferramentas, para o card. */
  ferramentasCurtas: string[];
  /** Prévia do card em barras ("Barras do card" em projetos.md). */
  barras: Barra[];
  principal: boolean;
  pergunta?: string;
  resposta?: string;
  resumo?: string;
  detalhes: [rotulo: string, valor: string][];
  links: Link[];
  imagem?: Imagem;
  grafico?: Grafico;
  /** O que o app faz, em itens "Termo: descrição", mostrados embaixo da imagem. */
  funcionalidades: string[];
}

// Campo em projetos.md e como ele aparece no site, na ordem de exibição.
const DETALHES = [
  ['Tecnologias', 'Ferramentas'],
  ['Destaques', 'Destaques'],
  ['Contexto', 'Contexto'],
  ['Meu papel', 'Meu papel'],
] as const;

const LINKS = [
  ['Demo', 'Abrir demonstração'],
  ['Jogar', 'Jogar no navegador'],
  ['Repositório', 'Ver código'],
] as const;

function lerFuncionalidades(campos: Record<string, string>): string[] {
  return (campos.Funcionalidades ?? '')
    .split(';')
    .map((item) => item.trim())
    .filter(Boolean)
    .map(maiuscula);
}

function lerBarras(nome: string, campos: Record<string, string>): Barra[] {
  const itens = (campos['Barras do card'] ?? '').split(';').map((item) => item.trim()).filter(Boolean);
  const lidas = itens.map((item) => {
    const partes = item.match(/^(.+?):\s*(\d+(?:,\d+)?)(.*)$/);
    if (!partes) throw new Error(`${nome}: em "Barras do card", escreva cada item como "Rótulo: 13,7%".`);
    return { rotulo: partes[1].trim(), valor: `${partes[2]}${partes[3].trim()}`, numero: Number(partes[2].replace(',', '.')) };
  });
  const maior = Math.max(...lidas.map((b) => b.numero));
  return lidas.map(({ rotulo, valor, numero }) => ({ rotulo, valor, tamanho: (numero / maior) * 100 }));
}

function lerSelos(emGrupo: boolean, campos: Record<string, string>): string[] {
  const selos = emGrupo ? ['Em grupo'] : [];
  if (campos.Demo) selos.push('Demo online');
  else if (campos.Jogar) selos.push('Jogar no navegador');
  else selos.push('Só código');
  return selos;
}

function lerImagem(nome: string, campos: Record<string, string>): Imagem | undefined {
  const arquivo = campos.Imagem;
  if (!arquivo) return undefined;
  const descricao = campos['Descrição da imagem'];
  if (!descricao) throw new Error(`${nome}: preencha "Descrição da imagem" em conteudo/projetos.md.`);
  return { arquivo, descricao, legenda: campos['Legenda da imagem'] };
}

function lerGrafico(nome: string, campos: Record<string, string>): Grafico | undefined {
  const grafico = campos['Gráfico'];
  if (!grafico) return undefined;
  if (!GRAFICOS.includes(grafico as Grafico)) {
    throw new Error(`${nome}: o gráfico "${grafico}" não existe. Use um destes: ${GRAFICOS.join(', ')}.`);
  }
  if (campos.Imagem) throw new Error(`${nome}: escolha imagem ou gráfico, os dois não cabem no mesmo lugar.`);
  return grafico as Grafico;
}

export function lerProjetos(markdown: string): Projeto[] {
  return lerSecoes(markdown)
    .filter((secao) => /^\d+\. /.test(secao.titulo))
    .map(({ titulo, campos }) => {
      const nome = titulo.replace(/^\d+\. /, '');
      const emGrupo = /em grupo/i.test(campos.Contexto ?? '');
      return {
        nome,
        area: campos['Área'],
        emGrupo,
        selos: lerSelos(emGrupo, campos),
        ferramentasCurtas: separarLista(campos.Tecnologias ?? '').slice(0, 3),
        barras: lerBarras(nome, campos),
        principal: Boolean(campos.Pergunta),
        pergunta: campos.Pergunta,
        resposta: campos.Resposta,
        resumo: campos.Resumo && maiuscula(campos.Resumo),
        detalhes: DETALHES.filter(([campo]) => campos[campo]).map(([campo, rotulo]) => [rotulo, maiuscula(campos[campo])]),
        links: LINKS.filter(([campo]) => campos[campo]).map(([campo, texto]) => {
          const [, url, observacao] = campos[campo].match(/^(\S+)(?:\s+\((.+)\))?$/)!;
          return { texto, url, observacao };
        }),
        imagem: lerImagem(nome, campos),
        grafico: lerGrafico(nome, campos),
        funcionalidades: lerFuncionalidades(campos),
      };
    });
}
