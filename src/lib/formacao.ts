// Transforma conteudo/formacao.md na linha do tempo da seção Formação.
// Cada "## Título" é uma etapa, na ordem do arquivo (a mais antiga primeiro).
// "## Pesquisa e extensão: Nome" separa o tipo do nome; sem os dois pontos, o tipo é "Graduação".
import { acharSecao, lerSecoes, maiuscula } from './conteudo.ts';

export interface Etapa {
  tipo: string;
  nome: string;
  periodo: string;
  /** Situação (Interrompido, Cursando, Concluído...) e, se for projeto em grupo, "Em grupo". */
  selos: string[];
  /** A etapa que está em andamento ganha o ponto cheio na linha do tempo. */
  atual: boolean;
  local?: string;
  descricao?: string;
  disciplinas: string[];
  cargas: string[];
  papel?: string;
}

const ORDINAIS: Record<string, string> = { primeiro: '1º', segundo: '2º' };

const ano = (texto?: string) => texto?.match(/\b(\d{4})\b/)?.[1];

/** "2020 a 2023" → "2020 – 2023"; "segundo semestre de 2025" → "2º sem. 2025"; Início e Previsão → os dois anos. */
export function escreverPeriodo(campos: Record<string, string>): string {
  const periodo = campos['Período'];
  if (periodo) {
    const intervalo = periodo.match(/^(\d{4})\s+a\s+(\d{4})$/);
    if (intervalo) return `${intervalo[1]} – ${intervalo[2]}`;
    const semestre = periodo.match(/^(primeiro|segundo) semestre de (\d{4})$/i);
    if (semestre) return `${ORDINAIS[semestre[1].toLowerCase()]} sem. ${semestre[2]}`;
    return maiuscula(periodo);
  }
  const inicio = ano(campos['Início']);
  const fim = ano(campos['Previsão de conclusão']);
  return inicio && fim ? `${inicio} – ${fim}` : (inicio ?? '');
}

function escreverLocal(campos: Record<string, string>): string | undefined {
  const lugar = campos['Instituição'] ?? (campos.Onde && maiuscula(campos.Onde));
  if (!lugar || !campos['Início']) return lugar;
  const previsao = campos['Previsão de conclusão'];
  return `${lugar} · início em ${campos['Início']}${previsao ? `, previsão de conclusão em ${previsao}` : ''}`;
}

const comPonto = (texto: string) => (/[.!?]$/.test(texto) ? texto : `${texto}.`);

export function lerFormacao(markdown: string) {
  const secoes = lerSecoes(markdown);
  const apresentacao = acharSecao(secoes, 'Formação').campos['Apresentação'];

  const itens: Etapa[] = secoes
    .filter((secao) => secao.nivel === 2)
    .map(({ titulo, campos, texto }) => {
      const [tipo, nome] = titulo.includes(': ') ? titulo.split(/:\s+(.*)/s) : ['Graduação', titulo];
      const situacao = campos['Situação'];
      const descricao = texto || campos['O que é'];
      return {
        tipo,
        nome,
        periodo: escreverPeriodo(campos),
        selos: [situacao && maiuscula(situacao), /em grupo/i.test(campos.Contexto ?? '') && 'Em grupo'].filter(
          (selo): selo is string => Boolean(selo),
        ),
        atual: /^cursando$/i.test(situacao ?? ''),
        local: escreverLocal(campos),
        descricao: descricao && comPonto(maiuscula(descricao)),
        disciplinas: (campos['Disciplinas em destaque'] ?? '').split(';').map((d) => d.trim()).filter(Boolean),
        cargas: (campos['Carga horária'] ?? '').split(/\s+e\s+/).map((c) => c.trim()).filter(Boolean),
        papel: campos['Meu papel'] && maiuscula(campos['Meu papel']),
      };
    });

  return { apresentacao, itens };
}
