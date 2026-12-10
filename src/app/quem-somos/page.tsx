import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Quem Somos',
  description:
    'Conheça o BH Digital, um projeto que reúne leitura bíblica, estudos, devocionais, lições, livros e ferramentas digitais.',
};

const servicos = [
  {
    titulo: 'Leitura e estudo da Bíblia',
    descricao:
      'A Bíblia Online permite navegar pelos livros e capítulos das Escrituras. A biblioteca de estudos reúne materiais temáticos, estudos de personagens e conteúdos para leitura e reflexão.',
    href: '/biblia',
    link: 'Abrir a Bíblia Online',
  },
  {
    titulo: 'Devocionais e lições',
    descricao:
      'O site organiza devocionais e lições bíblicas para adultos e jovens. Cada página apresenta o material disponível e suas referências para que o leitor possa acompanhar o tema e consultar a passagem bíblica.',
    href: '/devocionais',
    link: 'Explorar devocionais',
  },
  {
    titulo: 'Conteúdos e livros',
    descricao:
      'A biblioteca de conteúdos reúne leituras por assunto. A seção de livros apresenta as obras cadastradas no projeto e direciona às páginas de compra dos respectivos distribuidores quando disponíveis.',
    href: '/conteudos',
    link: 'Ver conteúdos',
  },
  {
    titulo: 'Ferramentas de apoio',
    descricao:
      'O BH Digital oferece geradores de esboços, explicações de passagens, estudos de personagens, perguntas para grupos e preparação de sermões. As respostas geradas servem como apoio e devem ser conferidas pelo usuário à luz do texto bíblico.',
    href: '/ferramentas',
    link: 'Conhecer as ferramentas',
  },
];

export default function QuemSomosPage() {
  return (
    <div className="min-h-screen bg-[#080E1B] py-16 px-4">
      <main className="max-w-4xl mx-auto space-y-10">
        <header className="space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-[#E5C05B]">Sobre o projeto</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Quem Somos</h1>
          <p className="text-lg leading-relaxed text-slate-300">
            O BH Digital é um projeto digital cristão que reúne recursos para leitura,
            estudo e ensino bíblico em um só lugar. Seu propósito é facilitar o acesso
            a materiais de estudo e ferramentas de apoio, com navegação aberta pelas
            páginas públicas do site.
          </p>
        </header>

        <section aria-labelledby="servicos-title" className="space-y-5">
          <h2 id="servicos-title" className="text-2xl font-bold text-white">O que você encontra no BH Digital</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {servicos.map((servico) => (
              <article key={servico.titulo} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-3">
                <h3 className="text-lg font-bold text-white">{servico.titulo}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{servico.descricao}</p>
                <Link href={servico.href} className="inline-flex text-sm font-semibold text-[#E5C05B] hover:text-white">
                  {servico.link} <span aria-hidden="true" className="ml-1">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-3">
          <h2 className="text-2xl font-bold text-white">Como usar os materiais</h2>
          <p className="leading-relaxed text-slate-300">
            Consulte as referências indicadas e leia o trecho bíblico no contexto antes
            de usar um estudo em aula, grupo ou mensagem. Ferramentas automatizadas
            podem ajudar a organizar ideias, mas não substituem a leitura das fontes,
            a revisão editorial nem o discernimento de quem prepara o ensino.
          </p>
          <p className="leading-relaxed text-slate-300">
            O conteúdo público pode ser acessado sem criar uma conta. Algumas funções
            de perfil e recursos adicionais podem pedir autenticação ou depender de
            serviços externos, conforme indicado em cada página.
          </p>
        </section>

        <p className="text-sm text-slate-400">
          Para informações sobre dados e condições de uso, consulte a{' '}
          <Link href="/privacidade" className="text-[#E5C05B] hover:text-white">Política de Privacidade</Link>{' '}
          e os <Link href="/termos" className="text-[#E5C05B] hover:text-white">Termos de Uso</Link>.
          Para falar com o projeto, acesse <Link href="/contato" className="text-[#E5C05B] hover:text-white">Contato</Link>.
        </p>
      </main>
    </div>
  );
}
