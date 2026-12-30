import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';
import { SERIE_JOVENS_2027 } from '@/lib/licoes-jovens-2027';
import { COMENTARIOS_JOVENS_2027 } from '@/lib/licoes-jovens-2027-comentarios';

export const metadata: Metadata = {
  title: 'Lições Bíblicas Jovens — 1º Trimestre de 2027 | BH Digital',
  description: 'Índice das 13 lições da revista Lições Bíblicas Jovens, Aluno, da CPAD: O Trono da Graça.',
  alternates: { canonical: '/licoes-jovens/2027' },
};

export default function LicoesJovens2027Page() {
  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
      <Link href="/licoes-jovens" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-blue-300">
        <ArrowLeft size={16} /> Voltar para Lições Jovens
      </Link>

      <section className="overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-[#0F1E3A] via-[#0A1326] to-[#070D18] p-6 shadow-2xl sm:p-10 lg:p-12">
        <div className="grid items-center gap-9 md:grid-cols-[1fr_260px] lg:gap-14">
          <div className="space-y-5">
            <p className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
              Lições Bíblicas • Jovens — Aluno • {SERIE_JOVENS_2027.trimestre}
            </p>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{SERIE_JOVENS_2027.titulo}</h1>
            <p className="max-w-3xl text-lg font-semibold leading-relaxed text-blue-200">{SERIE_JOVENS_2027.subtitulo}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              <span>Comentarista: <b className="text-white">{SERIE_JOVENS_2027.comentarista}</b></span>
              <span>Editora: <b className="text-white">{SERIE_JOVENS_2027.editora}</b></span>
              <span>13 lições</span>
            </div>
            <a href="#licoes" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-5 py-3 text-sm font-bold text-white">
              Ver as 13 lições <BookOpen size={16} />
            </a>
          </div>
          <div className="mx-auto w-48 sm:w-56 md:w-full">
            <Image src={SERIE_JOVENS_2027.capa} alt="Capa de Lições Bíblicas Jovens, Aluno, 1º Trimestre de 2027: O Trono da Graça" width={1578} height={2375} priority sizes="(max-width: 768px) 224px, 260px" className="h-auto w-full rounded-xl border border-white/15 shadow-2xl" />
          </div>
        </div>
      </section>

      <section id="licoes" className="scroll-mt-24 space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Índice da revista</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">As 13 lições em Hebreus</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Abra cada comentário original do BH Digital para consultar contexto, exposição bíblica, aplicação e perguntas de reflexão.</p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMENTARIOS_JOVENS_2027.map((licao) => (
            <li key={licao.slug}>
              <Link href={`/licoes-jovens/2027/${licao.slug}`} className="group flex min-h-36 flex-col rounded-2xl border border-slate-800 bg-[#080E1B] p-5 transition hover:-translate-y-0.5 hover:border-blue-500/50">
                <span className="text-xs font-bold tracking-wider text-blue-300">LIÇÃO {String(licao.numero).padStart(2, '0')}</span>
                <h3 className="mt-3 flex-1 text-lg font-bold leading-snug text-white group-hover:text-blue-200">{licao.titulo}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-300">Abrir comentário <BookOpen size={15} /></span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="pdf" className="scroll-mt-24 rounded-3xl border border-blue-500/25 bg-[#080E1B] p-6 sm:p-9">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">Material da editora</p>
          <h2 className="text-2xl font-bold text-white">Revista em PDF</h2>
          <p className="text-sm leading-7 text-slate-300">A revista é uma publicação da CPAD. O arquivo fornecido foi usado como referência para confirmar a estrutura da lição; ele não é hospedado nesta página. Consulte a editora para as opções oficiais de acesso.</p>
          <a href={SERIE_JOVENS_2027.fontePdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-5 py-3 text-sm font-bold text-white">
            Acessar a CPAD <ExternalLink size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}
