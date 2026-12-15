// Números e dinheiro no formato brasileiro, usados pelas partes interativas dos projetos.

/** 1234,5 → "1.234,50" (com as casas pedidas). */
export function numero(valor: number, casas = 1): string {
  return valor.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

/** 13.49 → "R$ 13,49"; -407.3 → "−R$ 407,30". */
export function dinheiro(valor: number): string {
  const texto = `R$ ${numero(Math.abs(valor), 2)}`;
  return valor < 0 ? `−${texto}` : texto;
}
