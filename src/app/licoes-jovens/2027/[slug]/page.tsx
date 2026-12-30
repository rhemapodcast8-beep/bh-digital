import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, CheckCircle2 } from 'lucide-react';
import { COMENTARIOS_JOVENS_2027 } from '@/lib/licoes-jovens-2027-comentarios';
import { SERIE_JOVENS_2027 } from '@/lib/licoes-jovens-2027';

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return COMENTARIOS_JOVENS_2027.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const licao = COMENTARIOS_JOVENS_2027.find((item) => item.slug === slug);
  if (!licao) return { title: 'Lição não encontrada | BH Digital', robots: { index: false, follow: true } };
  return {
    title: `Lição ${String(licao.numero).padStart(2, '0')}: ${licao.titulo} | Lições Jovens 2027 | BH Digital`,
    description: `${licao.texto}. Comentário bíblico original sobre ${licao.titulo}, com exposição, aplicação e perguntas para reflexão.`,
    alternates: { canonical: `/licoes-jovens/2027/${licao.slug}` },
  };
}

export default async function LicaoJovens2027Page({ params }: Props) {
  const { slug } = await params;
  const index = COMENTARIOS_JOVENS_2027.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const licao = COMENTARIOS_JOVENS_2027[index];
  const anterior = COMENTARIOS_JOVENS_2027[index - 1];
  const proxima = COMENTARIOS_JOVENS_2027[index + 1];

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link href="/licoes-jovens/2027" className="inline-flex items-center gap-2 text-slate-300 hover:text-blue-300"><ArrowLeft size={16} /> Coleção de Jovens 2027</Link>
        <span className="text-xs text-slate-500">Lição {String(licao.numero).padStart(2, '0')} de 13</span>
      </nav>

      <header className="space-y-5 rounded-3xl border border-blue-500/30 bg-gradient-to-br from-[#0F1E3A] via-[#0A1326] to-[#070D18] p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-300">Lições Bíblicas Jovens — Aluno · {SERIE_JOVENS_2027.trimestre}</p>
        <p className="text-sm font-bold uppercase tracking-wider text-blue-200">Lição {String(licao.numero).padStart(2, '0')}</p>
        <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">{licao.titulo}</h1>
        <p className="flex items-center gap-2 text-sm font-semibold text-slate-300"><BookOpen size={16} className="text-blue-300" /> Texto bíblico: {licao.texto}</p>
        <p className="text-sm leading-6 text-slate-400">Referência bibliográfica: Lições Bíblicas Jovens, Aluno, CPAD, 1º trimestre de 2027. Comentário original do BH Digital, desenvolvido a partir do texto bíblico e da organização temática da revista.</p>
        <div className="rounded-xl border border-blue-900/50 bg-slate-950/40 p-4 text-sm leading-6 text-slate-200"><strong className="text-blue-300">Texto bíblico da lição:</strong> {licao.texto}</div>
      </header>

      <section id="texto-aureo" className="scroll-mt-24 rounded-2xl border border-blue-500/25 bg-[#0F1E3A]/35 p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Texto Áureo · {licao.textoPrincipal}</p>
        <blockquote className="mt-4 border-l-2 border-blue-400 pl-4 text-lg font-semibold leading-8 text-white">{licao.textoAureo}</blockquote>
        <p className="mt-4 text-sm leading-7 text-slate-300">{licao.comentarioTextoAureo}</p>
      </section>

      <section id="verdade-pratica" className="scroll-mt-24 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white">Verdade Prática</h2>
        <p className="mt-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4 text-sm font-semibold leading-6 text-blue-100">{licao.verdade}</p>
        <p className="mt-4 text-sm leading-7 text-slate-300">{licao.comentarioVerdadePratica}</p>
      </section>

      <section id="leitura-classe" className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Leitura Bíblica em Classe</p><h2 className="mt-2 text-xl font-bold text-white">Exposição sequencial · {licao.texto}</h2></div>
        <div className="space-y-4">{licao.leituraBiblicaComentada.map((trecho) => <article key={trecho.referencia} className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"><h3 className="font-bold text-blue-200">{trecho.referencia}</h3><p className="mt-2 text-sm leading-7 text-slate-300">{trecho.comentario}</p></article>)}</div>
      </section>

      <section id="leituras-semanais" aria-labelledby="leituras-semanais-titulo" className="scroll-mt-24 rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7">
        <h2 id="leituras-semanais-titulo" className="mb-4 text-lg font-bold text-white">Leitura semanal da revista</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          {licao.leituraSemanal.map((leitura) => <div key={leitura.dia} className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"><dt className="text-xs font-bold uppercase tracking-wider text-blue-300">{leitura.dia} · {leitura.referencia}</dt><dd className="mt-1 text-sm font-semibold text-slate-200">{leitura.tema}</dd><dd className="mt-2 text-sm leading-6 text-slate-400">{leitura.comentario}</dd></div>)}
        </dl>
      </section>

      <nav aria-label="Índice desta lição" className="rounded-2xl border border-slate-800 bg-[#080E1B] p-5">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-300"><Bookmark size={16} /> Índice da lição</h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {[['texto-aureo', 'Texto Áureo'], ['verdade-pratica', 'Verdade Prática'], ['leitura-classe', 'Leitura em Classe'], ['leituras-semanais', 'Leitura Semanal'], ['introducao', 'Introdução'], ['objetivos', 'Objetivos'], ['contexto', 'Contexto bíblico'], ...licao.topicos.map((topico, i) => [`topico-${i + 1}`, topico.titulo]), ...(licao.lingua?.length ? [['idiomas', 'Línguas originais']] : []), ['aplicacao', 'Aplicação'], ['conclusao', 'Conclusão e revisão']].map(([id, label]) => <a key={id} href={`#${id}`} className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-slate-300 hover:border-blue-500/50 hover:text-white">{label}</a>)}
        </div>
      </nav>

      <section id="introducao" className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white">Introdução contextualizada</h2>
        <p className="text-sm leading-7 text-slate-300">{licao.introducao}</p>
        <div className="border-t border-slate-800 pt-4"><h3 className="mb-2 font-bold text-blue-300">Resumo da lição</h3><p className="text-sm leading-7 text-slate-300">{licao.resumo}</p></div>
      </section>

      <section id="objetivos" className="scroll-mt-24 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8">
        <h2 className="mb-4 text-xl font-bold text-white">Objetivos da lição</h2>
        <ul className="space-y-3">{licao.objetivos.map((objetivo) => <li key={objetivo} className="flex gap-3 text-sm leading-6 text-slate-300"><CheckCircle2 size={17} className="mt-1 shrink-0 text-blue-300" />{objetivo}</li>)}</ul>
      </section>

      <section id="contexto" className="scroll-mt-24 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white">Contexto histórico e bíblico</h2>
        <p className="mt-4 text-sm leading-7 text-slate-300">{licao.contexto}</p>
      </section>

      <section className="space-y-6">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Exposição bíblica</p><h2 className="mt-2 text-2xl font-bold text-white">Desenvolvimento dos tópicos</h2></div>
        {licao.topicos.map((topico, i) => <article id={`topico-${i + 1}`} key={topico.titulo} className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-800 bg-[#080E1B]">
          <header className="border-b border-slate-800 bg-slate-900/70 p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-wider text-blue-300">Tópico {i + 1} · {topico.referencia}</p><h3 className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl">{topico.titulo}</h3></header>
          <div className="space-y-6 p-5 sm:p-7"><p className="text-sm leading-7 text-slate-300">{topico.comentario}</p>{topico.pontos.map((ponto, j) => <section key={ponto.titulo} className="space-y-2 border-t border-slate-800 pt-5"><h4 className="font-bold text-blue-200">{i + 1}.{j + 1} {ponto.titulo}</h4><p className="text-sm leading-7 text-slate-300">{ponto.comentario}</p></section>)}</div>
        </article>)}
      </section>

      {licao.lingua?.length ? <section id="idiomas" className="scroll-mt-24 space-y-4"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Observações lexicais</p><h2 className="mt-2 text-2xl font-bold text-white">Línguas originais em contexto</h2><p className="mt-2 text-xs leading-5 text-slate-500">As notas lexicais aparecem quando ajudam a compreender o argumento da passagem.</p></div><div className="grid gap-4">{licao.lingua.map((nota) => <article key={`${nota.idioma}-${nota.forma}`} className="rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-wider text-blue-300">{nota.idioma} · {nota.transliteracao}</p><h3 className="mt-2 text-xl font-bold text-white">{nota.forma}</h3><dl className="mt-4 space-y-3 text-sm leading-6"><div><dt className="font-bold text-blue-200">Significado lexical</dt><dd className="text-slate-300">{nota.lexical}</dd></div><div><dt className="font-bold text-blue-200">Contexto no texto</dt><dd className="text-slate-300">{nota.contexto}</dd></div><div><dt className="font-bold text-blue-200">Contribuição interpretativa</dt><dd className="text-slate-300">{nota.interpretacao}</dd></div><div><dt className="font-bold text-blue-200">Aplicação</dt><dd className="text-slate-300">{nota.aplicacao}</dd></div></dl></article>)}</div></section> : null}

      <section id="aplicacao" className="scroll-mt-24 rounded-2xl border border-blue-500/25 bg-[#0F1E3A]/40 p-6 sm:p-8"><h2 className="text-xl font-bold text-white">Síntese teológica e aplicação</h2><p className="mt-4 text-sm leading-7 text-slate-300">{licao.teologia}</p><h3 className="mt-5 font-bold text-blue-200">Para a vida cristã e a realidade dos jovens</h3><p className="mt-2 text-sm leading-7 text-slate-300">{licao.aplicacao}</p></section>

      <section id="conclusao" className="scroll-mt-24 space-y-5 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8"><h2 className="text-xl font-bold text-white">Conclusão e reflexão</h2><p className="text-sm leading-7 text-slate-300">{licao.conclusao}</p><div><h3 className="mb-3 font-bold text-blue-200">Perguntas para reflexão e revisão</h3><ol className="list-decimal space-y-4 pl-5 text-sm leading-6 text-slate-300">{licao.perguntas.map((pergunta, i) => <li key={pergunta}><p>{pergunta}</p><p className="mt-2"><strong className="text-blue-200">Resposta comentada ({licao.respostas[i].referencia}):</strong> {licao.respostas[i].resposta}</p></li>)}</ol></div></section>

      <nav aria-label="Navegação entre lições" className="grid gap-3 border-t border-slate-800 pt-5 sm:grid-cols-2">
        {anterior ? <Link href={`/licoes-jovens/2027/${anterior.slug}`} className="rounded-xl border border-slate-800 bg-[#080E1B] p-4 text-sm text-slate-300 hover:border-blue-500/50"><span className="mb-1 flex items-center gap-2 text-xs text-blue-300"><ArrowLeft size={14} /> Lição anterior</span>{String(anterior.numero).padStart(2, '0')}. {anterior.titulo}</Link> : <span className="rounded-xl border border-slate-900 p-4 text-xs text-slate-600">Primeira lição</span>}
        {proxima ? <Link href={`/licoes-jovens/2027/${proxima.slug}`} className="rounded-xl border border-slate-800 bg-[#080E1B] p-4 text-right text-sm text-slate-300 hover:border-blue-500/50"><span className="mb-1 flex items-center justify-end gap-2 text-xs text-blue-300">Próxima lição <ArrowRight size={14} /></span>{String(proxima.numero).padStart(2, '0')}. {proxima.titulo}</Link> : <span className="rounded-xl border border-slate-900 p-4 text-right text-xs text-slate-600">Última lição</span>}
      </nav>
      <div className="text-center"><Link href="/licoes-jovens/2027" className="text-sm font-semibold text-blue-300 underline underline-offset-4">Voltar ao índice de Jovens 2027</Link></div>
      <p className="text-center text-xs leading-5 text-slate-600">Comentário original do BH Digital. A revista CPAD é citada como referência bibliográfica.</p>
    </main>
  );
}
