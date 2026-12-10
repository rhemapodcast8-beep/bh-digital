import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Condições gerais para acessar e utilizar os conteúdos e ferramentas do BH Digital.',
};

export default function TermosLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
