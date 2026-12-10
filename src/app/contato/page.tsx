import type { Metadata } from 'next';
import { BookOpen, ExternalLink, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato com o BH Digital pelos canais públicos do projeto.',
};

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] py-16 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-white">Contato</h1>
          <p className="text-lg text-slate-300">
            Use os canais públicos do BH Digital para acompanhar o projeto e enviar uma mensagem pelas opções de contato disponíveis.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <a href="https://wa.me/5582987616759" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-8 flex items-start gap-4 hover:border-[#D4AF37]/60 transition-colors">
            <span className="w-12 h-12 shrink-0 rounded-full bg-[#1E3A8A]/30 text-[#E5C05B] flex items-center justify-center"><MessageCircle className="w-6 h-6" /></span>
            <span className="space-y-2">
              <span className="block text-lg font-bold text-white">WhatsApp</span>
              <span className="block text-sm leading-relaxed text-slate-300">Canal divulgado no projeto para dúvidas sobre o WIPE CRM. A disponibilidade de resposta depende da equipe responsável.</span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C05B]">Abrir conversa <span aria-hidden="true">↗</span></span>
            </span>
          </a>
          <a href="https://www.youtube.com/channel/UC0iUfFE9lOdzj_ycZGzkIdg" target="_blank" rel="noopener noreferrer" className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-8 flex items-start gap-4 hover:border-[#D4AF37]/60 transition-colors">
            <span className="w-12 h-12 shrink-0 rounded-full bg-[#1E3A8A]/30 text-[#E5C05B] flex items-center justify-center"><ExternalLink className="w-6 h-6" /></span>
            <span className="space-y-2">
              <span className="block text-lg font-bold text-white">YouTube</span>
              <span className="block text-sm leading-relaxed text-slate-300">Acompanhe o canal público do BH Digital. Para contato, use as opções de mensagem que a própria plataforma disponibilizar.</span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5C05B]">Visitar o canal <span aria-hidden="true">↗</span></span>
            </span>
          </a>
        </div>

        <p className="text-center text-sm text-slate-400">O projeto não publica neste site um endereço postal ou e-mail geral de atendimento. O formulário de contato ainda não está conectado a um sistema de envio.</p>

        <div className="text-center pt-8">
          <Link href="/" className="inline-flex items-center gap-2 text-[#E5C05B] hover:text-white transition-colors">
            <BookOpen className="w-4 h-4" />
            <span>Voltar ao início</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
