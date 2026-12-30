import type { Metadata } from 'next';
import { JornadaBiblicaClient } from './JornadaBiblicaClient';
import { PremiumPageBackground } from '@/components/ui/PremiumPageBackground';

export const metadata: Metadata = {
  title: 'Minha Jornada com a Bíblia',
  description: 'Organize sua leitura bíblica contínua, acompanhe o progresso e registre reflexões pessoais.',
};

export default function JornadaBiblicaPage() {
  return (
    <>
      <PremiumPageBackground variant="default" />
      <div className="page-content">
        <JornadaBiblicaClient />
      </div>
    </>
  );
}
