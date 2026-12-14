// Cálculos do gráfico da abertura. Rodam quando o site é gerado, não no navegador do visitante.

export interface Pessoa {
  genero: string;
  cargo: string;
  salario: number;
}

export interface Grupo {
  salarios: number[];
  media: number;
}

export interface Cargo {
  cargo: string;
  mulheres: Grupo;
  homens: Grupo;
  /** Média das mulheres em relação à dos homens: -0.08 é 8% a menos. */
  diferenca: number;
}

export interface Escala {
  de: number;
  ate: number;
  inicio: number;
  fim: number;
}

export function lerPessoas(csv: string): Pessoa[] {
  const [cabecalho, ...linhas] = csv.trim().split(/\r?\n/);
  const colunas = cabecalho.split(',');
  const [genero, cargo, salario] = ['genero', 'cargo', 'salario'].map((nome) => colunas.indexOf(nome));

  return linhas.map((linha) => {
    const valores = linha.split(',');
    return { genero: valores[genero], cargo: valores[cargo], salario: Number(valores[salario]) };
  });
}

function media(valores: number[]): number {
  return valores.reduce((soma, valor) => soma + valor, 0) / valores.length;
}

export function resumirPorCargo(pessoas: Pessoa[]): Cargo[] {
  const nomes = [...new Set(pessoas.map((p) => p.cargo))];

  return nomes
    .map((nome) => {
      const grupo = (genero: string): Grupo => {
        const salarios = pessoas.filter((p) => p.cargo === nome && p.genero === genero).map((p) => p.salario);
        return { salarios, media: media(salarios) };
      };
      const mulheres = grupo('F');
      const homens = grupo('M');
      return {
        cargo: nome.replace(/^Analista /, ''),
        mulheres,
        homens,
        diferenca: (mulheres.media - homens.media) / homens.media,
      };
    })
    .sort((a, b) => media([...a.mulheres.salarios, ...a.homens.salarios]) - media([...b.mulheres.salarios, ...b.homens.salarios]));
}

export function posicaoLog(valor: number, { de, ate, inicio, fim }: Escala): number {
  return inicio + (Math.log(valor / de) / Math.log(ate / de)) * (fim - inicio);
}

const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const porcentagem = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
  signDisplay: 'always',
});

export function formatarReais(valor: number): string {
  return reais.format(valor);
}

export function formatarDiferenca(fracao: number): string {
  return porcentagem.format(fracao).replace('-', '−');
}
