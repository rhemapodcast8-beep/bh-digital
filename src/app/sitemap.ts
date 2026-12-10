import type { MetadataRoute } from 'next';
import {
  MOCK_LIVROS,
  MOCK_LICOES,
  MOCK_LICOES_JOVENS,
  MOCK_MATERIAIS,
  MOCK_ESTUDOS,
  MOCK_ESTUDO_CATEGORIAS,
  MOCK_CONTEUDOS,
} from '@/lib/mockData';
import { PERSONAGENS_BIBLICOS } from '@/lib/data/personagens';
import { getCanonicalDevotionalSlug, MOCK_DEVOCIONAIS_CANONICOS } from '@/lib/data/devocionais';
import { isEditoriallyApproved } from '@/lib/content-indexing';

const BASE_URL = 'https://bhdigitaltech.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Páginas institucionais e pilares públicos principais
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/biblia`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/estudos`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/estudos/personagens`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/devocionais`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/licoes`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/licoes-jovens`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/livros`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/materiais`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/ferramentas`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...['gerador', 'exegese', 'gerador-esboco', 'perguntas', 'personagens', 'sermao', 'wipe-crm'].map((tool) => ({
      url: `${BASE_URL}/ferramentas/${tool}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${BASE_URL}/conteudos`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/premium`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contato`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/quem-somos`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacidade`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/termos`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Categorias de estudos
  const slugify = (text: string) => text.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  const categoriasExistentes = MOCK_ESTUDO_CATEGORIAS
    .map(({ slug }) => slug)
    .filter((slug) => {
      const categoryStudies = MOCK_ESTUDOS.filter((estudo) => slugify(estudo.categoria) === slug);
      return categoryStudies.length > 0 && categoryStudies.every((estudo) =>
        isEditoriallyApproved(`/estudos/${slug}/${estudo.slug}`),
      );
    });
  const categoriaEstudosRoutes: MetadataRoute.Sitemap = categoriasExistentes.map(
    (slug) => ({
      url: `${BASE_URL}/estudos/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }),
  );

  const estudoRoutes: MetadataRoute.Sitemap = MOCK_ESTUDOS.filter((estudo) => isEditoriallyApproved(`/estudos/${slugify(estudo.categoria)}/${estudo.slug}`)).map((estudo) => ({
    url: `${BASE_URL}/estudos/${slugify(estudo.categoria)}/${estudo.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const conteudoRoutes: MetadataRoute.Sitemap = MOCK_CONTEUDOS.filter((conteudo) => isEditoriallyApproved(`/conteudos/${conteudo.slug}`)).map((conteudo) => ({
    url: `${BASE_URL}/conteudos/${conteudo.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const personagemRoutes: MetadataRoute.Sitemap = PERSONAGENS_BIBLICOS.map((personagem) => ({
    url: `${BASE_URL}/estudos/personagens/${personagem.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // Livros
  const livroRoutes: MetadataRoute.Sitemap = MOCK_LIVROS.map((livro) => ({
    url: `${BASE_URL}/livros/${livro.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Lições Adultos
  const licaoRoutes: MetadataRoute.Sitemap = MOCK_LICOES.map((licao) => ({
    url: `${BASE_URL}/licoes/${licao.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Lições Jovens
  const licaoJovensRoutes: MetadataRoute.Sitemap = MOCK_LICOES_JOVENS.map(
    (licao) => ({
      url: `${BASE_URL}/licoes-jovens/${licao.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  );

  // Materiais
  const materialRoutes: MetadataRoute.Sitemap = MOCK_MATERIAIS.filter((mat) => mat.slug).map((mat) => ({
    url: `${BASE_URL}/materiais/${mat.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Devocionais
  const devocionalRoutes: MetadataRoute.Sitemap = MOCK_DEVOCIONAIS_CANONICOS.filter((dev) => isEditoriallyApproved(`/devocionais/${getCanonicalDevotionalSlug(dev.slug)}`)).map((dev) => ({
    url: `${BASE_URL}/devocionais/${getCanonicalDevotionalSlug(dev.slug)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const approvedContentSections = new Set<string>();
  if (MOCK_ESTUDOS.length > 0 && MOCK_ESTUDOS.every((estudo) => isEditoriallyApproved(`/estudos/${slugify(estudo.categoria)}/${estudo.slug}`))) {
    approvedContentSections.add('/estudos');
  }
  if (MOCK_DEVOCIONAIS_CANONICOS.length > 0 && MOCK_DEVOCIONAIS_CANONICOS.every((dev) => isEditoriallyApproved(`/devocionais/${getCanonicalDevotionalSlug(dev.slug)}`))) {
    approvedContentSections.add('/devocionais');
  }
  if (MOCK_CONTEUDOS.length > 0 && MOCK_CONTEUDOS.every((conteudo) => isEditoriallyApproved(`/conteudos/${conteudo.slug}`))) {
    approvedContentSections.add('/conteudos');
  }
  const indexableStaticRoutes = staticRoutes.filter((route) => {
    const pathname = new URL(route.url).pathname;
    return !['/estudos', '/devocionais', '/conteudos'].includes(pathname)
      || approvedContentSections.has(pathname);
  });

  return [
    ...indexableStaticRoutes,
    ...categoriaEstudosRoutes,
    ...estudoRoutes,
    ...conteudoRoutes,
    ...personagemRoutes,
    ...livroRoutes,
    ...licaoRoutes,
    ...licaoJovensRoutes,
    ...materialRoutes,
    ...devocionalRoutes,
  ];
}

