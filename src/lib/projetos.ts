// Transforma conteudo/projetos.md nos projetos do site.
// Entra só o que tem número no título ("## 1. Nome"). Com "Pergunta", o projeto ganha bloco grande.
import { lerSecoes } from './conteudo.ts';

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

export interface Projeto {
  nome: string;
  principal: boolean;
  pergunta?: string;
  resposta?: string;
  resumo?: string;
  detalhes: [rotulo: string, valor: string][];
  links: Link[];
  imagem?: Imagem;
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

const maiuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);

function lerImagem(nome: string, campos: Record<string, string>): Imagem | undefined {
  const arquivo = campos.Imagem;
  if (!arquivo) return undefined;
  const descricao = campos['Descrição da imagem'];
  if (!descricao) throw new Error(`${nome}: preencha "Descrição da imagem" em conteudo/projetos.md.`);
  return { arquivo, descricao, legenda: campos['Legenda da imagem'] };
}

export function lerProjetos(markdown: string): Projeto[] {
  return lerSecoes(markdown)
    .filter((secao) => /^\d+\. /.test(secao.titulo))
    .map(({ titulo, campos }) => {
      const nome = titulo.replace(/^\d+\. /, '');
      return {
        nome,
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
      };
    });
}
