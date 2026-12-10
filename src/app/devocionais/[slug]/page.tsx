import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getCanonicalDevotional,
  getCanonicalDevotionalSlug,
  MOCK_DEVOCIONAIS,
  MOCK_DEVOCIONAIS_CANONICOS,
} from '@/lib/data/devocionais';
import { DevocionalDetailClient } from './DevocionalDetailClient';
import { editorialRobots } from '@/lib/content-indexing';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = new Set([
    ...MOCK_DEVOCIONAIS.map((dev) => dev.slug),
    ...MOCK_DEVOCIONAIS_CANONICOS.map((dev) => getCanonicalDevotionalSlug(dev.slug)!),
  ]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const devocional = getCanonicalDevotional(slug);
  if (!devocional) {
    return { title: 'Devocional Não Encontrado' };
  }
  return {
    title: `${devocional.titulo} | BH Digital`,
    description: devocional.resumo,
    alternates: { canonical: `/devocionais/${getCanonicalDevotionalSlug(slug)}` },
    robots: editorialRobots(`/devocionais/${getCanonicalDevotionalSlug(slug)}`),
  };
}

export default async function DevocionalDetailPage({ params }: Props) {
  const { slug } = await params;
  const canonical = getCanonicalDevotional(slug);

  if (!canonical) {
    notFound();
  }

  const canonicalSlug = getCanonicalDevotionalSlug(slug);
  if (canonicalSlug !== slug) {
    permanentRedirect(`/devocionais/${canonicalSlug}`);
  }

  const currentIndex = MOCK_DEVOCIONAIS_CANONICOS.findIndex((d) => d.slug === canonical.slug);
  const devocional = canonical;
  
  // Previous is visually "Yesterday" (index - 1)
  const anterior = currentIndex > 0 ? {
    slug: getCanonicalDevotionalSlug(MOCK_DEVOCIONAIS_CANONICOS[currentIndex - 1].slug)!,
    titulo: MOCK_DEVOCIONAIS_CANONICOS[currentIndex - 1].titulo
  } : null;

  // Next is visually "Tomorrow" (index + 1)
  const proximo = currentIndex < MOCK_DEVOCIONAIS_CANONICOS.length - 1 ? {
    slug: getCanonicalDevotionalSlug(MOCK_DEVOCIONAIS_CANONICOS[currentIndex + 1].slug)!,
    titulo: MOCK_DEVOCIONAIS_CANONICOS[currentIndex + 1].titulo
  } : null;

  return (
    <DevocionalDetailClient 
      devocional={devocional} 
      anterior={anterior} 
      proximo={proximo} 
    />
  );
}
