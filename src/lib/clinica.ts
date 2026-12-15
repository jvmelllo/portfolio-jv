// Simulação da regra principal do Sistema de Clínica Veterinária: toda vacina antirrábica aplicada é
// comunicada ao governo. Segue clinica_api/services/integracao.py do repositório sdm-clinica-vet:
//   PENDENTE -> ENVIADA -> CONFIRMADA | FALHA
// - a comunicação é gravada como PENDENTE junto com a vacina, e só depois o sistema tenta o governo;
// - governo fora do ar (503): a comunicação volta a PENDENTE e será reenviada;
// - governo lento (timeout): o governo grava, mas a resposta não chega: fica ENVIADA, e reenviar é seguro;
// - cada comunicação tem uma chave fixa: o governo reconhece a repetição e devolve o mesmo protocolo;
// - o reenvio automático para na primeira resposta de "fora do ar" e desiste depois de 5 tentativas.

export type Modo = 'normal' | 'fora' | 'lento';
export type Situacao = 'PENDENTE' | 'ENVIADA' | 'CONFIRMADA' | 'FALHA';

export interface Comunicacao {
  vacina: number;
  animal: string;
  situacao: Situacao;
  tentativas: number;
  protocolo?: string;
}

export interface Estado {
  modo: Modo;
  comunicacoes: Comunicacao[];
  /** Chave da comunicação → protocolo, do lado do governo. */
  governo: Record<string, string>;
  registrosNoGoverno: number;
  ultimoEvento: string;
}

export const MAX_TENTATIVAS = 5;
const ANIMAIS = ['Rex', 'Mel', 'Thor', 'Luna', 'Bob', 'Nina'];

export function novoEstado(): Estado {
  return { modo: 'normal', comunicacoes: [], governo: {}, registrosNoGoverno: 0, ultimoEvento: '' };
}

const chave = (c: Comunicacao) => `vacina-${c.vacina}-antirrabica`;
const nome = (c: Comunicacao) => `Vacina ${c.vacina} (${c.animal})`;

/** Uma tentativa de entregar a comunicação. Devolve a comunicação, o governo e o que aconteceu. */
function enviar(estado: Estado, c: Comunicacao, automatico: boolean) {
  const tentativas = c.tentativas + 1;
  const governo = { ...estado.governo };

  if (estado.modo === 'fora') {
    const desistiu = automatico && tentativas >= MAX_TENTATIVAS;
    return {
      comunicacao: { ...c, tentativas, situacao: (desistiu ? 'FALHA' : 'PENDENTE') as Situacao },
      governo,
      foraDoAr: true,
      evento: desistiu
        ? `${nome(c)}: governo fora do ar de novo. Limite de ${MAX_TENTATIVAS} tentativas atingido: virou falha e precisa de reenvio manual.`
        : `${nome(c)}: governo fora do ar. A vacina continua registrada na clínica e a comunicação ficou pendente.`,
    };
  }

  // No ar ou lento: o governo processa. Se a chave já existe, devolve o mesmo protocolo sem gravar de novo.
  const repetida = chave(c) in governo;
  if (!repetida) governo[chave(c)] = `GOV-${String(Object.keys(governo).length + 1).padStart(4, '0')}`;
  const protocolo = governo[chave(c)];

  if (estado.modo === 'lento') {
    return {
      comunicacao: { ...c, tentativas, situacao: 'ENVIADA' as Situacao },
      governo,
      foraDoAr: false,
      evento: `${nome(c)}: o governo demorou e a resposta não chegou. Fica como enviada; reenviar é seguro.`,
    };
  }

  return {
    comunicacao: { ...c, tentativas, situacao: 'CONFIRMADA' as Situacao, protocolo },
    governo,
    foraDoAr: false,
    evento: repetida
      ? `${nome(c)}: o governo já tinha essa vacina e devolveu o mesmo protocolo, ${protocolo}. Nada foi duplicado.`
      : `${nome(c)}: confirmada pelo governo, protocolo ${protocolo}.`,
  };
}

function comGoverno(estado: Estado, governo: Record<string, string>, comunicacoes: Comunicacao[], evento: string): Estado {
  return { ...estado, governo, comunicacoes, registrosNoGoverno: Object.keys(governo).length, ultimoEvento: evento };
}

/** Registra a vacina com a comunicação pendente e, logo depois, tenta o governo uma vez. */
export function aplicarVacina(estado: Estado): Estado {
  const numero = estado.comunicacoes.length + 1;
  const nova: Comunicacao = { vacina: numero, animal: ANIMAIS[(numero - 1) % ANIMAIS.length], situacao: 'PENDENTE', tentativas: 0 };
  const r = enviar(estado, nova, false);
  return comGoverno(estado, r.governo, [...estado.comunicacoes, r.comunicacao], r.evento);
}

/** O reenvio automático: tenta cada comunicação pendente ou enviada, em ordem, e para se o governo estiver fora do ar. */
export function reenviarPendencias(estado: Estado): Estado {
  let atual = estado;
  const eventos: string[] = [];
  const comunicacoes = [...estado.comunicacoes];
  for (let i = 0; i < comunicacoes.length; i++) {
    const c = comunicacoes[i];
    if ((c.situacao !== 'PENDENTE' && c.situacao !== 'ENVIADA') || c.tentativas >= MAX_TENTATIVAS) continue;
    const r = enviar(atual, c, true);
    comunicacoes[i] = r.comunicacao;
    atual = { ...atual, governo: r.governo };
    eventos.push(r.evento);
    if (r.foraDoAr) break;
  }
  const evento = eventos.length ? eventos.join(' ') : 'Nenhuma comunicação pendente para reenviar.';
  return comGoverno(estado, atual.governo, comunicacoes, evento);
}

export function contarSituacoes(estado: Estado): Record<Situacao, number> {
  const contagem: Record<Situacao, number> = { CONFIRMADA: 0, PENDENTE: 0, ENVIADA: 0, FALHA: 0 };
  for (const c of estado.comunicacoes) contagem[c.situacao] += 1;
  return contagem;
}
