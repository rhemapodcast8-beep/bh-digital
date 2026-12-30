import { createSupabaseServerClient } from '../../../lib/supabase/server';
import { LIVROS_BIBLICOS } from '../../../lib/data/livros-biblicos';
import { resolveJourneyAuth } from '../../../lib/jornada-biblica/auth';
import { isBibleJourney, isJourneyMutation } from '../../../lib/jornada-biblica/validation';
import { classifyJourneyRpcError, type JourneyErrorCategory } from '../../../lib/jornada-biblica/errors';
import type { BibleJourney, JourneyEventPageInfo, JourneyMutation, JourneyNote, JourneyProgress, JourneySnapshotCursor } from '../../../lib/jornada-biblica/types';

type SupabaseClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;
type DbError = { code?: string; name?: string; message?: string };

class JourneyApiError extends Error {
  readonly category: JourneyErrorCategory;
  readonly retryable: boolean;

  constructor(
    message: string,
    readonly status: number,
    readonly stage: string,
    readonly code?: string,
    category?: JourneyErrorCategory,
    retryable?: boolean,
  ) {
    super(message);
    this.category = category ?? (status === 400 ? 'validation' : status === 401 ? 'authentication'
      : status === 403 ? 'authorization' : status === 404 ? 'not_found'
        : status === 409 ? 'conflict' : status === 503 ? 'unavailable' : 'internal');
    this.retryable = retryable ?? status === 503;
  }
}

function json(data: unknown, status = 200): Response {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

function isUuid(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function isTimestamp(value: unknown): value is string {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

function isCursor(value: unknown): value is JourneySnapshotCursor {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const cursor = value as Record<string, unknown>;
  if (!Number.isSafeInteger(cursor.userRevision) || Number(cursor.userRevision) < 0) return false;
  const tupleValid = (candidate: unknown, timestampField: string) => {
    if (candidate === undefined) return true;
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return false;
    const tuple = candidate as Record<string, unknown>;
    return isUuid(tuple.id) && isTimestamp(tuple[timestampField]);
  };
  return tupleValid(cursor.journey, 'createdAt') && tupleValid(cursor.notes, 'createdAt')
    && tupleValid(cursor.history, 'occurredAt')
    && (cursor.notesDone === undefined || typeof cursor.notesDone === 'boolean')
    && (cursor.historyDone === undefined || typeof cursor.historyDone === 'boolean');
}

async function authenticatedUser(supabase: SupabaseClient) {
  const { data, error } = await supabase.auth.getUser();
  const auth = resolveJourneyAuth(data.user, error);
  if (auth.failed) throw new JourneyApiError('Não foi possível validar a autenticação.', 503, 'auth.getUser', error?.code, 'unavailable', true);
  return auth.userId ? data.user : null;
}

function safeDbError(stage: string, error: DbError): JourneyApiError {
  const classification = error.code
    ? classifyJourneyRpcError(error.code, stage)
    : classifyJourneyRpcError('08006', stage);
  return new JourneyApiError(classification.message, classification.status, stage, error.code, classification.category, classification.retryable);
}

function unexpectedApiError(stage: string, error: unknown, fallbackMessage: string): JourneyApiError {
  const message = error instanceof Error ? error.message : '';
  if (error instanceof TypeError || /network|fetch|timeout|timed out|abort/i.test(message)) {
    return new JourneyApiError(fallbackMessage, 503, stage, undefined, 'unavailable', true);
  }
  return new JourneyApiError(fallbackMessage, 500, stage, undefined, 'internal', false);
}

function mapSnapshotJourney(value: unknown, userRevision: number): { journey: BibleJourney; pageInfo: JourneyEventPageInfo } | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const journey = value as Record<string, unknown>;
  if (!Array.isArray(journey.progress) || !Array.isArray(journey.notes) || !Array.isArray(journey.history)) return null;
  const progress: JourneyProgress[] = journey.progress.map((value) => {
    const row = value as Record<string, unknown>;
    return {
      bookNumber: Number(row.bookNumber),
      chapter: Number(row.chapter),
      readAt: String(row.readAt),
      updatedAt: String(row.updatedAt),
    };
  });
  const notes = journey.notes as JourneyNote[];
  const mapped: BibleJourney = {
    id: String(journey.id),
    planDays: Number(journey.planDays) as BibleJourney['planDays'],
    planVersion: Number(journey.planVersion) as 1,
    startedOn: String(journey.startedOn),
    createdAt: String(journey.createdAt),
    completedAt: journey.completedAt === null || journey.completedAt === undefined ? null : String(journey.completedAt),
    progress,
    notes,
    history: journey.history as BibleJourney['history'],
  };
  if (!isBibleJourney(mapped)) return null;
  if (!Number.isSafeInteger(journey.journeyRevision) || Number(journey.journeyRevision) < 0
    || typeof journey.hasMoreNotes !== 'boolean' || typeof journey.hasMoreHistory !== 'boolean'
    || typeof journey.notesDone !== 'boolean' || typeof journey.historyDone !== 'boolean') return null;
  const isEventCursor = (cursor: unknown, timestampField: string) => cursor === null || (
    Boolean(cursor) && typeof cursor === 'object' && !Array.isArray(cursor)
    && isUuid((cursor as Record<string, unknown>).id)
    && isTimestamp((cursor as Record<string, unknown>)[timestampField])
  );
  if (!isEventCursor(journey.notesCursor, 'createdAt') || !isEventCursor(journey.historyCursor, 'occurredAt')) return null;
  return {
    journey: mapped,
    pageInfo: {
      userRevision,
      journeyRevision: Number(journey.journeyRevision),
      notesCursor: journey.notesCursor as JourneyEventPageInfo['notesCursor'],
      historyCursor: journey.historyCursor as JourneyEventPageInfo['historyCursor'],
      hasMoreNotes: journey.hasMoreNotes,
      hasMoreHistory: journey.hasMoreHistory,
      notesDone: journey.notesDone,
      historyDone: journey.historyDone,
    },
  };
}

async function readJourneySnapshot(
  supabase: SupabaseClient,
  journeyId: string | null = null,
  cursor: JourneySnapshotCursor = { userRevision: 0 },
  hasCursor = false,
) {
  const { data, error } = await supabase.rpc('read_bible_journey_snapshot', {
    p_journey_id: journeyId,
    p_cursor: hasCursor ? cursor : {},
    p_page_size: 50,
    p_include_chapters: true,
  }).abortSignal(AbortSignal.timeout(20000));
  if (error) throw safeDbError('journey.snapshot', error);
  if (!data || typeof data !== 'object' || !Array.isArray((data as Record<string, unknown>).journeys)
    || !Number.isSafeInteger((data as Record<string, unknown>).userRevision)
    || typeof (data as Record<string, unknown>).hasMoreJourneys !== 'boolean') {
    throw new JourneyApiError('A leitura completa da jornada não pôde ser confirmada.', 503, 'journey.snapshot.shape');
  }
  const raw = data as { journeys: unknown[]; userRevision: number; journeyCursor: unknown; hasMoreJourneys: boolean };
  if (raw.hasMoreJourneys && !isCursor(raw.journeyCursor)) {
    throw new JourneyApiError('A continuação da leitura retornou um cursor inválido.', 503, 'journey.snapshot.cursor');
  }
  const pages = raw.journeys.map((entry) => mapSnapshotJourney(entry, raw.userRevision));
  if (pages.some((page) => page === null)) {
    throw new JourneyApiError('Os dados salvos da jornada estão inconsistentes.', 503, 'journey.snapshot.integrity');
  }
  return {
    journeys: pages.map((page) => page!.journey),
    pageInfo: Object.fromEntries(pages.map((page) => [page!.journey.id, page!.pageInfo])) as Record<string, JourneyEventPageInfo>,
    userRevision: raw.userRevision,
    journeyCursor: raw.hasMoreJourneys ? raw.journeyCursor as JourneySnapshotCursor : null,
    hasMoreJourneys: raw.hasMoreJourneys,
  };
}

export async function GET(request: Request) {
  let stage = 'supabase.initialize';
  try {
    const url = new URL(request.url);
    const journeyIdParam = url.searchParams.get('journeyId');
    const cursorParam = url.searchParams.get('cursor');
    // This flag is ignored for compatibility: only sparse read rows are returned.
    if (journeyIdParam && !isUuid(journeyIdParam)) throw new JourneyApiError('O identificador da jornada é inválido.', 400, 'journey.id', undefined, 'validation');
    if (cursorParam && cursorParam.length > 2048) throw new JourneyApiError('O cursor da leitura é inválido.', 400, 'journey.cursor', undefined, 'validation');
    let cursor: JourneySnapshotCursor = { userRevision: 0 };
    if (cursorParam) {
      try {
        const parsed = JSON.parse(cursorParam) as unknown;
        if (!isCursor(parsed)) throw new Error('invalid cursor');
        cursor = parsed;
      } catch {
        throw new JourneyApiError('O cursor da leitura é inválido.', 400, 'journey.cursor', undefined, 'validation');
      }
    }
    const supabase = await createSupabaseServerClient({ requestTimeoutMs: 20000 });
    stage = 'auth.getUser';
    const user = await authenticatedUser(supabase);
    if (!user) return json({ authenticated: false, journeys: [] });
    stage = 'journeys.snapshot';
    const snapshot = await readJourneySnapshot(supabase, journeyIdParam, cursor, Boolean(cursorParam));
    return json({ authenticated: true, userId: user.id, ...snapshot });
  } catch (error) {
    const apiError = error instanceof JourneyApiError ? error : unexpectedApiError(stage, error, 'Não foi possível carregar sua jornada agora.');
    console.error('[Minha Jornada] falha ao carregar dados', { stage: apiError.stage, code: apiError.code });
    return json({ error: apiError.message, category: apiError.category, retryable: apiError.retryable }, apiError.status);
  }
}

async function requireUser(supabase: SupabaseClient) {
  const user = await authenticatedUser(supabase);
  if (!user) throw new JourneyApiError('Entre na sua conta para sincronizar a jornada.', 401, 'auth.noSession', undefined, 'authentication');
  return user;
}

async function saveJourney(supabase: SupabaseClient, input: unknown, sourceJourneyId: string | undefined, operationId: string): Promise<string> {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !isBibleJourney(input)) {
    throw new JourneyApiError('A jornada enviada é inválida ou incompleta.', 400, 'journey.validate');
  }
  const { data, error } = await supabase.rpc('create_or_import_bible_journey', {
    p_journey: input,
    p_source_journey_id: sourceJourneyId ?? null,
    p_operation_id: operationId,
  }).abortSignal(AbortSignal.timeout(20000));
  if (error) throw safeDbError('journey.create.rpc', error);
  if (!isUuid(data)) throw new JourneyApiError('A jornada criada não pôde ser confirmada.', 503, 'journey.create.confirm');
  return data;
}

async function mutateChapter(supabase: SupabaseClient, mutation: Extract<JourneyMutation, { action: 'markChapter' }>) {
  const { data, error } = await supabase.rpc('set_bible_journey_chapter_state', {
    p_journey_id: mutation.journeyId,
    p_book_number: mutation.bookNumber,
    p_chapter: mutation.chapter,
    p_read: mutation.readAt !== null,
    p_event_id: mutation.operationId,
  }).abortSignal(AbortSignal.timeout(20000));
  if (error) throw safeDbError('chapter.save.rpc', error);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new JourneyApiError('A atualização do capítulo não pôde ser confirmada.', 503, 'chapter.save.shape');
  const result = data as Record<string, unknown>;
  const chapter = {
    bookNumber: Number(result.bookNumber),
    chapter: Number(result.chapter),
    readAt: result.readAt === null ? null : String(result.readAt),
    updatedAt: String(result.updatedAt),
  };
  if (!LIVROS_BIBLICOS.some((book) => book.bookNumber === chapter.bookNumber && chapter.chapter >= 1 && chapter.chapter <= book.capitulosCount)
    || !isTimestamp(chapter.updatedAt)
    || (chapter.readAt !== null && !isTimestamp(chapter.readAt)) || !isTimestamp(String(result.eventAt))) {
    throw new JourneyApiError('A atualização do capítulo retornou dados inválidos.', 503, 'chapter.save.integrity');
  }
  const completedAt = result.completedAt === null || result.completedAt === undefined ? null : String(result.completedAt);
  if (completedAt !== null && !isTimestamp(completedAt)) {
    throw new JourneyApiError('A conclusão da jornada retornou dados inválidos.', 503, 'chapter.save.completion');
  }
  return {
    chapter,
    completedAt,
    eventAt: String(result.eventAt),
  };
}

async function addNote(supabase: SupabaseClient, body: Record<string, unknown>) {
  const { journeyId, dayNumber, note } = body;
  if (!isUuid(journeyId) || !Number.isInteger(dayNumber) || !note || typeof note !== 'object' || Array.isArray(note)) {
    throw new JourneyApiError('A anotação enviada é inválida.', 400, 'note.validate');
  }
  const inputNote = note as JourneyNote;
  if (!isUuid(inputNote.id) || inputNote.dayNumber !== dayNumber || typeof inputNote.body !== 'string'
    || !inputNote.body.trim() || inputNote.body.length > 5000 || !isTimestamp(inputNote.createdAt)) {
    throw new JourneyApiError('A anotação enviada é inválida.', 400, 'note.validate.body');
  }
  const { data, error } = await supabase.rpc('add_bible_journey_note', {
    p_journey_id: journeyId,
    p_note: inputNote,
  }).abortSignal(AbortSignal.timeout(20000));
  if (error) throw safeDbError('note.save.rpc', error);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new JourneyApiError('A anotação não pôde ser confirmada.', 503, 'note.save.shape');
  const savedNote = data as JourneyNote;
  if (!isJourneyMutation({ action: 'addNote', operationId: '00000000-0000-4000-8000-000000000000', journeyId, dayNumber, note: savedNote })
    || savedNote.id !== inputNote.id || savedNote.body !== inputNote.body) {
    throw new JourneyApiError('A anotação gravada retornou dados inconsistentes.', 503, 'note.save.integrity');
  }
  return { note: savedNote };
}

export async function POST(request: Request) {
  let stage = 'supabase.initialize';
  try {
    const supabase = await createSupabaseServerClient({ requestTimeoutMs: 20000 });
    await requireUser(supabase);
    let body: unknown;
    try { body = await request.json(); } catch { throw new JourneyApiError('O conteúdo enviado não é um JSON válido.', 400, 'request.json'); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new JourneyApiError('A operação enviada é inválida.', 400, 'request.validate');
    const payload = body as Record<string, unknown>;
    stage = `action.${String(payload.action ?? 'unknown')}`;
    if (!isJourneyMutation(payload)) throw new JourneyApiError('A operação enviada é inválida ou incompleta.', 400, 'request.validate');
    let result: Record<string, unknown>;
    if (payload.action === 'saveJourney') {
      if (payload.sourceJourneyId !== undefined && !isUuid(payload.sourceJourneyId)) {
        throw new JourneyApiError('A origem da jornada importada é inválida.', 400, 'journey.import.source');
      }
      const journeyId = await saveJourney(supabase, payload.journey, payload.sourceJourneyId, payload.operationId);
      const snapshot = await readJourneySnapshot(supabase, journeyId);
      const [journey] = snapshot.journeys;
      if (!journey) throw new JourneyApiError('A jornada criada não pôde ser confirmada.', 503, 'journey.create.confirm');
      result = { journey, userRevision: snapshot.userRevision, pageInfo: snapshot.pageInfo[journeyId] };
    } else if (payload.action === 'markChapter') {
      result = await mutateChapter(supabase, payload);
    } else {
      result = await addNote(supabase, payload);
    }
    return json({ success: true, ...result });
  } catch (error) {
    const apiError = error instanceof JourneyApiError ? error : unexpectedApiError(stage, error, 'Não foi possível salvar sua jornada agora.');
    console.error('[Minha Jornada] falha ao salvar dados', { stage: apiError.stage, code: apiError.code });
    return json({ error: apiError.message, category: apiError.category, retryable: apiError.retryable }, apiError.status);
  }
}
