import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MOCK_LICOES } from '@/lib/mockLicoes';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MOCK_LICOES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const licao = MOCK_LICOES.find((item) => item.slug === slug);
  if (!licao) return { title: 'Lição histórica não encontrada | BH Digital', robots: { index: false, follow: true } };

  return {
    title: `Arquivo Histórico — Lição ${String(licao.numero).padStart(2, '0')}: ${licao.titulo} | BH Digital`,
    description: `${licao.subtitulo} Texto bíblico: ${licao.referenciaBiblica}. Registro histórico de ${licao.trimestre}.`,
    robots: { index: false, follow: true },
    alternates: { canonical: `/licoes/adultos/arquivo/${licao.slug}` },
  };
}

export default async function LicaoHistoricaAdultosPage({ params }: Props) {
  const { slug } = await params;
  const index = MOCK_LICOES.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const licao = MOCK_LICOES[index];
  const anterior = MOCK_LICOES[index - 1];
  const proxima = MOCK_LICOES[index + 1];

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Navegação do arquivo" className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link href="/licoes/adultos/arquivo" className="inline-flex items-center gap-2 text-slate-300 hover:text-white">
          <ArrowLeft size={16} /> Voltar ao arquivo histórico
        </Link>
        <span className="text-xs text-slate-500">Lição {String(licao.numero).padStart(2, '0')} de {MOCK_LICOES.length} · {licao.trimestre}</span>
      </nav>

      <header className="space-y-5 rounded-3xl border border-slate-700 bg-gradient-to-br from-[#0F1E3A] via-[#0A1326] to-[#070D18] p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {licao.imagemCapa && <Image src={licao.imagemCapa} width={120} height={160} alt={`Imagem histórica da lição ${licao.numero}: ${licao.titulo}`} className="h-36 w-28 shrink-0 rounded-lg border border-white/10 object-cover" />}
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Arquivo Histórico · Lições Bíblicas Adultos · {licao.trimestre}</p>
            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">{licao.titulo}</h1>
            <p className="text-base font-medium leading-relaxed text-slate-300">{licao.subtitulo}</p>
            <p className="inline-flex rounded-full border border-slate-700 bg-slate-950/50 px-3 py-1 text-xs text-slate-400">{licao.status}</p>
          </div>
        </div>
        <dl className="grid gap-3 border-t border-slate-800 pt-4 text-sm sm:grid-cols-2">
          <div><dt className="font-bold text-slate-400">Tema do trimestre</dt><dd className="mt-1 text-slate-200">{licao.temaTrimestre}</dd></div>
          <div><dt className="font-bold text-slate-400">Texto bíblico</dt><dd className="mt-1 text-slate-200">{licao.referenciaBiblica}</dd></div>
          {licao.comentarista && <div><dt className="font-bold text-slate-400">Comentarista</dt><dd className="mt-1 text-slate-200">{licao.comentarista}</dd></div>}
          {licao.data && <div><dt className="font-bold text-slate-400">Data</dt><dd className="mt-1 text-slate-200">{licao.data}</dd></div>}
          {licao.hinosSugeridos && <div><dt className="font-bold text-slate-400">Hinos sugeridos</dt><dd className="mt-1 text-slate-200">{licao.hinosSugeridos}</dd></div>}
        </dl>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="space-y-3 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
          <h2 className="font-bold text-slate-200">Texto áureo · {licao.textoAureo.referencia}</h2>
          <blockquote className="border-l-2 border-slate-500 pl-4 font-serif text-base italic leading-7 text-white">{licao.textoAureo.texto}</blockquote>
          <p className="text-sm leading-6 text-slate-400">{licao.textoAureo.comentario}</p>
        </article>
        <article className="space-y-3 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
          <h2 className="font-bold text-slate-200">Verdade prática</h2>
          <p className="text-white">{licao.verdadePratica.frase}</p>
          <p className="text-sm leading-6 text-slate-400">{licao.verdadePratica.explicacao}</p>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Leitura bíblica diária</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {licao.leituraDiaria.map((leitura) => <li key={leitura.dia} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
            <p className="font-bold text-slate-200">{leitura.dia} · {leitura.referencia}</p><p className="mt-1 leading-6 text-slate-400">{leitura.tema}</p>
          </li>)}
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Leitura bíblica em classe · {licao.leituraClasse.referencia}</h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-300">{licao.leituraClasse.texto}</p>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Introdução</h2>
        <p className="text-sm leading-7 text-slate-300">{licao.introducao}</p>
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <h3 className="font-bold text-slate-200">Palavra-chave · {licao.palavraChave.termo}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">{licao.palavraChave.explicacao}</p>
        </div>
        {licao.subsidioProfessor && <p className="text-sm leading-7 text-slate-300">{licao.subsidioProfessor}</p>}
      </section>

      <section className="space-y-5">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-slate-400">Conteúdo histórico</p><h2 className="mt-2 text-2xl font-bold text-white">Desenvolvimento da lição</h2></div>
        {licao.desenvolvimento.map((topico, i) => <article key={`${i}-${topico.titulo}`} className="overflow-hidden rounded-2xl border border-slate-800 bg-[#080E1B]">
          <header className="border-b border-slate-800 bg-slate-900/60 p-5 sm:p-7"><h3 className="text-xl font-bold leading-snug text-white">{topico.titulo}</h3></header>
          <div className="space-y-5 p-5 sm:p-7">
            {topico.pontos.map((ponto) => <section key={ponto.titulo} className="space-y-2"><h4 className="font-bold text-slate-200">{ponto.titulo}</h4><p className="whitespace-pre-line text-sm leading-7 text-slate-300">{ponto.conteudo}</p></section>)}
            <div className="grid gap-3 border-t border-slate-800 pt-4 sm:grid-cols-2">
              <div><h4 className="text-sm font-bold text-slate-300">Síntese</h4><p className="mt-1 text-sm leading-6 text-slate-400">{topico.sinopse}</p></div>
              <div><h4 className="text-sm font-bold text-slate-300">Aplicação</h4><p className="mt-1 text-sm leading-6 text-slate-400">{topico.aplicacao}</p></div>
            </div>
            <aside className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"><h4 className="text-sm font-bold text-slate-300">Auxílio didático</h4><p className="mt-1 text-sm leading-6 text-slate-400">{topico.auxilio}</p></aside>
          </div>
        </article>)}
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Comentário e verdades bíblicas</h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-300">{licao.comentarioProfundo}</p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">{licao.verdadeBiblica.map((verdade) => <li key={verdade}>{verdade}</li>)}</ul>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Aplicação para hoje</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {Object.entries(licao.aplicacaoHoje).map(([area, texto]) => <div key={area}><dt className="font-bold capitalize text-slate-200">{area}</dt><dd className="mt-1 text-sm leading-6 text-slate-400">{texto}</dd></div>)}
        </dl>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Reflexão e revisão</h2>
        <h3 className="font-bold text-slate-300">Perguntas para reflexão</h3>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{licao.perguntasReflexao.map((pergunta) => <li key={pergunta}>{pergunta}</li>)}</ol>
        <h3 className="border-t border-slate-800 pt-4 font-bold text-slate-300">Revisando o conteúdo</h3>
        <div className="space-y-4">{licao.revisandoConteudo.map((item, i) => <article key={`${i}-${item.pergunta}`}><h4 className="text-sm font-semibold text-slate-200">{item.pergunta}</h4><p className="mt-1 text-sm leading-6 text-slate-400">{item.resposta}</p></article>)}</div>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Conclusão</h2>
        <blockquote className="border-l-2 border-slate-500 pl-4 text-base font-semibold leading-7 text-slate-200">{licao.fraseAula}</blockquote>
        <p className="text-sm leading-7 text-slate-300">{licao.conclusao}</p>
      </section>

      <section className="space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Dinâmica de aula · {licao.dinamica.titulo}</h2>
        <p className="text-sm leading-6 text-slate-300"><strong>Objetivo:</strong> {licao.dinamica.objetivo}</p>
        <p className="text-sm leading-6 text-slate-300"><strong>Material:</strong> {licao.dinamica.material}</p>
        <p className="text-sm leading-6 text-slate-300"><strong>Preparação:</strong> {licao.dinamica.preparacao}</p>
        <p className="text-sm leading-6 text-slate-300"><strong>Execução:</strong> {licao.dinamica.execucao}</p>
        <p className="text-sm leading-6 text-slate-300"><strong>Aplicação:</strong> {licao.dinamica.aplicacao}</p>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 className="text-xl font-bold text-white">Vocabulário</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">{licao.vocabulario.map((item) => <div key={item.termo}><dt className="font-bold text-slate-200">{item.termo}</dt><dd className="mt-1 text-sm leading-6 text-slate-400">{item.definicao}</dd></div>)}</dl>
      </section>

      {(licao.videoDemoUrl || licao.linkFonteExterna) && <section className="flex flex-wrap gap-4 text-sm">
        {licao.videoDemoUrl && <a href={licao.videoDemoUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 underline">Vídeo relacionado</a>}
        {licao.linkFonteExterna && <a href={licao.linkFonteExterna} target="_blank" rel="noopener noreferrer" className="text-slate-300 underline">Fonte externa</a>}
      </section>}

      <nav aria-label="Navegação entre lições históricas" className="grid gap-3 border-t border-slate-800 pt-5 sm:grid-cols-2">
        {anterior ? <Link href={`/licoes/adultos/arquivo/${anterior.slug}`} className="rounded-xl border border-slate-800 bg-[#080E1B] p-4 text-sm text-slate-300 hover:border-slate-600"><span className="mb-1 flex items-center gap-2 text-xs text-slate-400"><ArrowLeft size={14} /> Lição anterior</span>{String(anterior.numero).padStart(2, '0')}. {anterior.titulo}</Link> : <span className="rounded-xl border border-slate-900 p-4 text-xs text-slate-600">Primeira lição histórica</span>}
        {proxima ? <Link href={`/licoes/adultos/arquivo/${proxima.slug}`} className="rounded-xl border border-slate-800 bg-[#080E1B] p-4 text-right text-sm text-slate-300 hover:border-slate-600"><span className="mb-1 flex items-center justify-end gap-2 text-xs text-slate-400">Próxima lição <ArrowRight size={14} /></span>{String(proxima.numero).padStart(2, '0')}. {proxima.titulo}</Link> : <span className="rounded-xl border border-slate-900 p-4 text-right text-xs text-slate-600">Última lição histórica</span>}
      </nav>

      <div className="flex flex-wrap justify-center gap-4 border-t border-slate-800 pt-5 text-sm">
        <Link href="/licoes/adultos/arquivo" className="text-slate-300 underline underline-offset-4">Voltar ao arquivo histórico</Link>
        <Link href="/licoes" className="font-semibold text-[#E5C05B] underline underline-offset-4">Coleção atual de Adultos — 1º trimestre de 2027</Link>
      </div>
    </main>
  );
}
