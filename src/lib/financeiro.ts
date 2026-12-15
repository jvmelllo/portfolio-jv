// A lógica do painel do Controle Financeiro, igual à do app (src/services/orcamento.py do repositório).
// Os valores chegam em centavos, como o app guarda, e saem em reais.

export type Situacao = 'ok' | 'atencao' | 'estourado';

export interface Mes {
  mes: string;
  entradas: number;
  saidas: number;
  gastos: { categoria: string; total: number }[];
}

/** Dentro do limite abaixo de 80%, atenção de 80% a 100% e estourado acima de 100%. */
export function situacaoDoPercentual(percentual: number): Situacao {
  if (percentual > 100) return 'estourado';
  if (percentual >= 80) return 'atencao';
  return 'ok';
}

export function resumoDoMes({ entradas, saidas, gastos }: Mes) {
  return {
    entradas: entradas / 100,
    saidas: saidas / 100,
    resultado: (entradas - saidas) / 100,
    gastos: gastos.map(({ categoria, total }) => ({
      categoria,
      valor: total / 100,
      parte: saidas > 0 ? (total / saidas) * 100 : 0,
    })),
  };
}

export function usoDoOrcamento({ categoria, limite, gasto }: { categoria: string; limite: number; gasto: number }) {
  const percentual = (gasto / limite) * 100;
  return { categoria, limite: limite / 100, gasto: gasto / 100, percentual, situacao: situacaoDoPercentual(percentual) };
}

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/** "2026-11" → "novembro de 2026", ou "nov" na forma curta. */
export function nomeDoMes(mes: string, curto = false): string {
  const [ano, numero] = mes.split('-').map(Number);
  const nome = MESES[numero - 1];
  return curto ? nome.slice(0, 3) : `${nome} de ${ano}`;
}
