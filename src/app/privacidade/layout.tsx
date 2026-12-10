import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Saiba quais dados e tecnologias podem ser utilizados pelo BH Digital e como obter informações sobre privacidade.',
};

export default function PrivacidadeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
