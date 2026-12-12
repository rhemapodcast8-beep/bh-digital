import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, CheckCircle2, Languages } from 'lucide-react';
import { LICOES_ADULTOS_2027, SERIE_ADULTOS_2027 } from '@/lib/licoes-adultos-2027';
import { editorialRobots } from '@/lib/content-indexing';

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() { return LICOES_ADULTOS_2027.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const licao = LICOES_ADULTOS_2027.find((item) => item.slug === slug);
  if (!licao) return { title: 'Lição não encontrada | BH Digital', robots: { index: false, follow: true } };
  return {
    title: `Lição ${String(licao.numero).padStart(2,'0')}: ${licao.titulo} | Lições Adultos 2027 | BH Digital`,
    description: `${licao.texto}. Comentário bíblico original com contexto, tópicos, aplicações e notas de línguas originais. Referência editorial: CPAD, Esequias Soares.`,
    robots: editorialRobots(`/licoes/${licao.slug}`),
    alternates: { canonical: `/licoes/${licao.slug}` },
  };
}

export default async function LicaoDetailPage({ params }: Props) {
  const { slug } = await params;
  const index = LICOES_ADULTOS_2027.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const licao = LICOES_ADULTOS_2027[index];
  const anterior = LICOES_ADULTOS_2027[index - 1];
  const proxima = LICOES_ADULTOS_2027[index + 1];
  return <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
    <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <Link href="/licoes" className="inline-flex items-center gap-2 text-slate-300 hover:text-[#E5C05B]"><ArrowLeft size={16}/> Coleção de Adultos 2027</Link>
      <span className="text-xs text-slate-500">Lição {String(licao.numero).padStart(2,'0')} de 13</span>
    </nav>
    <header className="space-y-5 rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#0F1E3A] via-[#0A1326] to-[#070D18] p-6 sm:p-10">
      <p className="text-xs font-bold uppercase tracking-widest text-[#E5C05B]">Lições Bíblicas Adultos · {SERIE_ADULTOS_2027.trimestre}</p>
      <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">{licao.titulo}</h1>
      <p className="flex items-center gap-2 text-sm font-semibold text-slate-300"><BookOpen size={16} className="text-[#E5C05B]"/> Texto-base: {licao.texto}</p>
      <p className="text-sm leading-6 text-slate-400">Referência bibliográfica: revista CPAD, comentarista {SERIE_ADULTOS_2027.comentarista}. Comentário original do BH Digital.</p>
    </header>

    <nav aria-label="Índice desta lição" className="rounded-2xl border border-slate-800 bg-[#080E1B] p-5">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#E5C05B]"><Bookmark size={16}/> Índice da lição</h2>
      <div className="flex flex-wrap gap-2 text-xs">
        {[['introducao','Introdução'],['objetivos','Objetivos'],...licao.topicos.map((topico,i)=>[`topico-${i+1}`,topico.titulo]),['idiomas','Línguas originais'],['aplicacao','Aplicação'],['conclusao','Conclusão e reflexão']].map(([id,label])=><a key={id} href={`#${id}`} className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-slate-300 hover:border-[#D4AF37]/50 hover:text-white">{label}</a>)}
      </div>
    </nav>

    <section id="introducao" className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8">
      <h2 className="text-xl font-bold text-white">Introdução contextualizada</h2><p className="text-sm leading-7 text-slate-300">{licao.introducao}</p>
      <div className="border-t border-slate-800 pt-4"><h3 className="mb-2 font-bold text-[#E5C05B]">Contexto histórico, político e espiritual</h3><p className="text-sm leading-7 text-slate-300">{licao.contexto}</p></div>
      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"><h3 className="text-xs font-bold uppercase tracking-wider text-[#E5C05B]">Texto áureo · {licao.aureoRef}</h3><blockquote className="mt-3 border-l-2 border-[#D4AF37] pl-3 font-serif text-sm italic leading-6 text-white">“{licao.aureo}”</blockquote></div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"><h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Verdade prática</h3><p className="mt-3 text-sm font-semibold leading-6 text-white">{licao.verdade}</p></div>
      </div>
    </section>

    <section id="objetivos" className="scroll-mt-24 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8">
      <h2 className="mb-4 text-xl font-bold text-white">Objetivos da lição</h2><ul className="space-y-3">{licao.objetivos.map((objetivo)=><li key={objetivo} className="flex gap-3 text-sm leading-6 text-slate-300"><CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-400"/>{objetivo}</li>)}</ul>
    </section>

    <section className="space-y-6">
      <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#E5C05B]">Exposição bíblica</p><h2 className="mt-2 text-2xl font-bold text-white">Desenvolvimento dos tópicos</h2></div>
      {licao.topicos.map((topico,i)=><article id={`topico-${i+1}`} key={topico.titulo} className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-800 bg-[#080E1B]">
        <header className="border-b border-slate-800 bg-slate-900/70 p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">Tópico {i+1} · {topico.referencia}</p><h3 className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl">{topico.titulo}</h3></header>
        <div className="space-y-6 p-5 sm:p-7">{topico.pontos.map((ponto,j)=><section key={ponto.titulo} className="space-y-2"><h4 className="font-bold text-[#E5C05B]">{i+1}.{j+1} {ponto.titulo}</h4><p className="text-sm leading-7 text-slate-300">{ponto.comentario}</p></section>)}
          <aside className="rounded-xl border border-emerald-900/60 bg-emerald-950/20 p-4"><h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Síntese para o ensino</h4><p className="mt-2 text-sm leading-6 text-slate-300">Leia o tópico em seu contexto, acompanhe a progressão dos versículos e conduza a classe da observação do texto à resposta de fé indicada pelo próprio argumento bíblico.</p></aside>
        </div>
      </article>)}
    </section>

    {licao.lingua?.length ? <section id="idiomas" className="scroll-mt-24 space-y-4"><div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-[#E5C05B]"><Languages size={15}/> Observações lexicais</p><h2 className="mt-2 text-2xl font-bold text-white">Línguas originais em contexto</h2><p className="mt-2 text-xs leading-5 text-slate-500">A definição lexical é distinguida da interpretação teológica. As formas gregas aparecem apenas em passagens neotestamentárias relacionadas.</p></div>
      <div className="grid gap-4">{licao.lingua.map((nota)=><article key={`${nota.idioma}-${nota.forma}`} className="rounded-2xl border border-slate-800 bg-[#080E1B] p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">{nota.idioma} · {nota.transliteracao}</p><h3 className="mt-2 text-xl font-bold text-white">{nota.forma}</h3><dl className="mt-4 space-y-3 text-sm leading-6"><div><dt className="font-bold text-[#E5C05B]">Significado lexical</dt><dd className="text-slate-300">{nota.lexical}</dd></div><div><dt className="font-bold text-[#E5C05B]">Contexto no texto</dt><dd className="text-slate-300">{nota.contexto}</dd></div><div><dt className="font-bold text-[#E5C05B]">Importância interpretativa</dt><dd className="text-slate-300">{nota.interpretacao}</dd></div><div><dt className="font-bold text-[#E5C05B]">Aplicação teológica</dt><dd className="text-slate-300">{nota.aplicacao}</dd></div></dl><a href={nota.fonte.split(';')[0]} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block break-all text-xs text-sky-300 underline">Fonte lexical: {nota.fonte}</a></article>)}</div>
    </section> : null}

    <section id="aplicacao" className="scroll-mt-24 rounded-2xl border border-[#D4AF37]/25 bg-[#0F1E3A]/40 p-6 sm:p-8"><h2 className="text-xl font-bold text-white">Interpretação teológica e aplicação</h2><p className="mt-4 text-sm leading-7 text-slate-300">{licao.teologia}</p><h3 className="mt-5 font-bold text-[#E5C05B]">Para a igreja e a vida cristã</h3><p className="mt-2 text-sm leading-7 text-slate-300">{licao.aplicacao}</p></section>

    <section id="conclusao" className="scroll-mt-24 space-y-5 rounded-2xl border border-slate-800 bg-[#080E1B] p-6 sm:p-8"><h2 className="text-xl font-bold text-white">Conclusão e orientação ao professor</h2><p className="text-sm leading-7 text-slate-300">{licao.conclusao}</p><div><h3 className="mb-3 font-bold text-[#E5C05B]">Perguntas para reflexão</h3><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{licao.perguntas.map((pergunta)=><li key={pergunta}>{pergunta}</li>)}</ol></div></section>

    <nav aria-label="Navegação entre lições" className="grid gap-3 border-t border-slate-800 pt-5 sm:grid-cols-2">
      {anterior ? <Link href={`/licoes/${anterior.slug}`} className="rounded-xl border border-slate-800 bg-[#080E1B] p-4 text-sm text-slate-300 hover:border-[#D4AF37]/50"><span className="mb-1 flex items-center gap-2 text-xs text-[#E5C05B]"><ArrowLeft size={14}/> Lição anterior</span>{String(anterior.numero).padStart(2,'0')}. {anterior.titulo}</Link> : <span className="rounded-xl border border-slate-900 p-4 text-xs text-slate-600">Primeira lição</span>}
      {proxima ? <Link href={`/licoes/${proxima.slug}`} className="rounded-xl border border-slate-800 bg-[#080E1B] p-4 text-right text-sm text-slate-300 hover:border-[#D4AF37]/50"><span className="mb-1 flex items-center justify-end gap-2 text-xs text-[#E5C05B]">Próxima lição <ArrowRight size={14}/></span>{String(proxima.numero).padStart(2,'0')}. {proxima.titulo}</Link> : <span className="rounded-xl border border-slate-900 p-4 text-right text-xs text-slate-600">Última lição</span>}
    </nav>
    <div className="text-center"><Link href="/licoes" className="text-sm font-semibold text-[#E5C05B] underline underline-offset-4">Voltar para a coleção</Link></div>
    <p className="text-center text-xs leading-5 text-slate-600">Material original do BH Digital. A revista CPAD e Esequias Soares são citados apenas como referência bibliográfica.</p>
  </main>;
}
