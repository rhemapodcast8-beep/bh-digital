export type JourneyErrorCategory = 'validation' | 'authentication' | 'authorization' | 'not_found' | 'conflict' | 'snapshot_stale' | 'unavailable' | 'internal';

export interface JourneyErrorClassification {
  status: number;
  category: JourneyErrorCategory;
  retryable: boolean;
  message: string;
}

export function classifyJourneyRpcError(code: string | undefined, stage: string): JourneyErrorClassification {
  if (code === '42501') return { status: 403, category: 'authorization', retryable: false, message: 'Esta operação não está autorizada.' };
  if (code === 'P0002') return { status: 404, category: 'not_found', retryable: false, message: 'A jornada ou o capítulo não foi encontrado.' };
  if (['22023', '22P02', '23502', '23503', '23514'].includes(code ?? '')) {
    return { status: 400, category: 'validation', retryable: false, message: 'Os dados enviados para a jornada são inválidos.' };
  }
  if (code === '23505') return { status: 409, category: 'conflict', retryable: false, message: 'A operação conflita com dados já salvos.' };
  if (code === '40001' && stage.includes('snapshot')) {
    return { status: 409, category: 'snapshot_stale', retryable: false, message: 'A jornada mudou durante a leitura. Atualize e tente novamente.' };
  }
  if (code === '40001' || code === '40P01' || code === '57014'
    || Boolean(code && (/^08/.test(code) || /^53/.test(code) || /^57/.test(code) || /^PGRST/.test(code)))) {
    return { status: 503, category: 'unavailable', retryable: true, message: 'O serviço está temporariamente indisponível. A operação continua salva para nova tentativa.' };
  }
  return { status: 500, category: 'internal', retryable: false, message: 'Não foi possível concluir esta operação.' };
}
