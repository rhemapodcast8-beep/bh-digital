import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, BookOpen, Download, ExternalLink } from 'lucide-react';
import { LICOES_ADULTOS_2027, SERIE_ADULTOS_2027 } from '@/lib/licoes-adultos-2027';
import { editorialRobots } from '@/lib/content-indexing';

export const metadata: Metadata = {
  title: 'Lições Bíblicas Adultos — 1º Trimestre de 2027 | BH Digital',
  description: 'Treze estudos originais sobre arrependimento, restauração e o Reino de Cristo no livro de Zacarias. Referência editorial: revista CPAD, comentarista Esequias Soares.',
  robots: editorialRobots('/licoes'),
  alternates: { canonical: '/licoes' },
};

export default function LicoesPage() {
  return <main className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
    <section className="overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#0F1E3A] via-[#0A1326] to-[#070D18] p-6 shadow-2xl sm:p-10 lg:p-12">
      <div className="grid items-center gap-9 md:grid-cols-[1fr_260px] lg:gap-14">
        <div className="space-y-5">
          <p className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E5C05B]">Lições Bíblicas • Adultos • 1º Trimestre 2027</p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{SERIE_ADULTOS_2027.titulo}</h1>
          <p className="max-w-3xl text-lg font-semibold leading-relaxed text-[#E5C05B]">{SERIE_ADULTOS_2027.subtitulo}</p>
          <p className="max-w-3xl text-sm leading-7 text-slate-300">{SERIE_ADULTOS_2027.descricao}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300"><span>Comentarista: <b className="text-white">{SERIE_ADULTOS_2027.comentarista}</b></span><span>Editora: <b className="text-white">{SERIE_ADULTOS_2027.editora}</b></span><span>13 comentários do BH Digital</span></div>
          <nav aria-label="Navegação da coleção" className="flex flex-wrap gap-3 pt-2">
            <a href="#licoes" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C05B] px-5 py-3 text-sm font-bold text-slate-950">Ver as 13 lições <BookOpen size={16}/></a>
            <a href="#pdf" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-950/50 px-5 py-3 text-sm font-bold text-white hover:border-[#D4AF37]"><Download size={16}/> Baixar Revista em PDF</a>
          </nav>
          <Link href="/licoes/adultos/arquivo" className="inline-flex text-sm text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-slate-200">
            Consultar arquivo histórico de lições anteriores
          </Link>
        </div>
        <div className="mx-auto w-48 sm:w-56 md:w-full">
          <Image src={SERIE_ADULTOS_2027.capa} alt="Capa de Lições Bíblicas Professor, Adultos, 1º Trimestre de 2027: Tornai para mim e Eu Tornarei para vós" width={839} height={1280} priority sizes="(max-width: 768px) 224px, 260px" className="h-auto w-full rounded-xl border border-white/15 shadow-2xl" />
        </div>
      </div>
    </section>

    <section id="licoes" className="scroll-mt-24 space-y-5">
      <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#E5C05B]">Índice de estudos</p><h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">As 13 lições de Zacarias</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Abra cada comentário para consultar contexto, texto-base, objetivos, tópicos e aplicações para o preparo da aula.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{LICOES_ADULTOS_2027.map((licao) => <article key={licao.slug} className="group flex flex-col rounded-2xl border border-slate-800 bg-[#080E1B] p-5 transition hover:-translate-y-0.5 hover:border-[#D4AF37]/50">
        <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-wider text-[#E5C05B]">LIÇÃO {String(licao.numero).padStart(2,'0')}</span><span className="font-mono text-xs text-slate-400">{licao.texto}</span></div>
        <h3 className="mt-3 flex-1 text-lg font-bold leading-snug text-white group-hover:text-[#E5C05B]">{licao.titulo}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{licao.verdade}</p>
        <Link href={`/licoes/${licao.slug}`} className="mt-5 inline-flex items-center gap-2 self-start rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white ring-1 ring-slate-700 hover:text-[#E5C05B]">Acessar comentário <ArrowUpRight size={16}/></Link>
      </article>)}</div>
    </section>

    <section id="pdf" className="scroll-mt-24 rounded-3xl border border-[#D4AF37]/30 bg-[#080E1B] p-6 sm:p-9">
      <div className="max-w-3xl space-y-4"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#E5C05B]">Material da editora</p><h2 className="text-2xl font-bold text-white">Baixar Revista em PDF</h2>
        <p className="text-sm leading-7 text-slate-300">A revista é uma publicação da CPAD. Não identificamos autorização pública para hospedar e distribuir gratuitamente o arquivo; por isso, o PDF não é disponibilizado nesta página. Consulte a edição e as opções de acesso diretamente na fonte oficial.</p>
        <p className="text-xs text-slate-500">Referência bibliográfica: Lições Bíblicas Adultos, Professor, 1º trimestre de 2027. Comentarista: Esequias Soares. CPAD.</p>
        <a href={SERIE_ADULTOS_2027.fontePdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C05B] px-5 py-3 text-sm font-bold text-slate-950">Acessar fonte oficial da CPAD <ExternalLink size={16}/></a>
      </div>
    </section>
    <p className="text-center text-xs leading-6 text-slate-500">Os comentários são produção original do BH Digital e não representam texto oficial da CPAD nem do comentarista indicado na referência editorial.</p>
  </main>;
}
