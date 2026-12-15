// A conta da Calculadora de gasto veicular, igual à do app (combustivel.py e pedagio.py do repositório).
// Roda na geração do site, para o valor inicial, e no navegador, a cada mudança.

export type Percurso = 'cidade' | 'estrada' | 'misto';

export interface Praca {
  tarifa: number;
  /** Só cobra em um sentido: na ida e volta, conta uma vez. */
  umSentido: boolean;
}

export interface Viagem {
  km: number;
  /** km por litro */
  consumo: number;
  preco: number;
  idaEVolta: boolean;
  praca?: Praca;
}

/** Misto supõe a mesma distância na cidade e na estrada, o que dá a média harmônica. */
export function consumoDoPercurso(veiculo: { cidade: number; estrada: number }, percurso: Percurso): number {
  if (percurso === 'cidade') return veiculo.cidade;
  if (percurso === 'estrada') return veiculo.estrada;
  return 2 / (1 / veiculo.cidade + 1 / veiculo.estrada);
}

export function calcularViagem({ km, consumo, preco, idaEVolta, praca }: Viagem) {
  const distancia = idaEVolta ? km * 2 : km;
  const litros = distancia / consumo;
  const combustivel = litros * preco;
  const passagens = idaEVolta && praca && !praca.umSentido ? 2 : 1;
  const pedagio = praca ? Math.round(praca.tarifa * passagens * 100) / 100 : 0;
  return { distancia, litros, combustivel, pedagio, total: combustivel + pedagio, porKm: preco / consumo };
}

export { dinheiro, numero } from './formato.ts';
