import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BookOpen, Archive } from 'lucide-react';
import { MOCK_LICOES } from '@/lib/mockLicoes';

export const metadata: Metadata = {
  title: 'Arquivo Histórico — Lições Bíblicas Adultos | BH Digital',
  description: 'Consulte as 13 lições históricas de Adultos do 4º trimestre de 2026, com tema baseado no livro de Deuteronômio.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/licoes/adultos/arquivo' },
};

export default function ArquivoHistoricoAdultosPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
      <nav aria-label="Navegação do arquivo" className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/licoes" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#E5C05B]">
          <ArrowLeft size={16} /> Coleção atual de Adultos 2027
        </Link>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300">
          <Archive size={14} /> Arquivo histórico
        </span>
      </nav>

      <header className="space-y-5 rounded-3xl border border-slate-700 bg-gradient-to-br from-[#0F1E3A] via-[#0A1326] to-[#070D18] p-6 shadow-2xl sm:p-10">
        <p className="inline-flex rounded-full border border-slate-600 bg-slate-950/50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-300">
          Conteúdo de trimestre anterior · Adultos · 4º Trimestre de 2026
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Arquivo Histórico — Lições Bíblicas Adultos</h1>
        <p className="max-w-4xl text-xl font-semibold leading-relaxed text-slate-200">{MOCK_LICOES[0]?.temaTrimestre}</p>
        <p className="max-w-3xl text-sm leading-7 text-slate-300">
          Esta coleção preserva os registros históricos do estudo de Deuteronômio. Ela é independente da coleção atual de Adultos, referente ao 1º trimestre de 2027.
        </p>
        <Link href="/licoes" className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-slate-950/50 px-4 py-3 text-sm font-bold text-[#E5C05B] hover:bg-slate-900">
          Acessar Lições de Adultos — 1º trimestre de 2027 <ArrowUpRight size={16} />
        </Link>
      </header>

      <section aria-labelledby="historical-lessons-heading" className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-slate-400">4º Trimestre de 2026</p>
          <h2 id="historical-lessons-heading" className="mt-2 text-2xl font-bold text-white sm:text-3xl">As 13 lições de Deuteronômio</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Selecione uma lição para consultar os dados e o conteúdo preservados do registro histórico.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_LICOES.map((licao) => (
            <article key={licao.slug} className="group flex flex-col rounded-2xl border border-slate-800 bg-[#080E1B] p-5 transition hover:border-slate-600">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold tracking-wider text-slate-300">LIÇÃO {String(licao.numero).padStart(2, '0')}</span>
                <span className="font-mono text-xs text-slate-400">{licao.referenciaBiblica}</span>
              </div>
              <h3 className="mt-3 flex-1 text-lg font-bold leading-snug text-white group-hover:text-slate-200">{licao.titulo}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{licao.subtitulo}</p>
              <Link href={`/licoes/adultos/arquivo/${licao.slug}`} className="mt-5 inline-flex items-center gap-2 self-start rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:border-slate-500">
                <BookOpen size={16} /> Consultar lição <ArrowUpRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
