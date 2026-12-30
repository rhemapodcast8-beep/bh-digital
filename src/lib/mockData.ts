import { 
  FerramentaItem, 
  EstudoCategoria,
  MaterialCategoria
} from '@/types';

// Re-exportações das lições (Adultos e Jovens)
export { MOCK_LICOES } from './mockLicoes';
export { MOCK_LICOES_JOVENS } from './mockLicoesJovens';

// Dados Dinâmicos Gerados Massivamente
import { MOCK_ESTUDOS_COMPLETOS } from './data/estudos';
import { MOCK_ESTUDOS_GERADOS } from './data/estudos_gerados';
import { MOCK_ESBOCOS_GERADOS } from './data/esbocos_gerados';
const slugifyStudyCategory = (category: string) => category.toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)+/g, '');

const studyRoutes = new Set<string>();
export const MOCK_ESTUDOS = [
  ...MOCK_ESTUDOS_COMPLETOS,
  ...MOCK_ESTUDOS_GERADOS,
  ...MOCK_ESBOCOS_GERADOS,
].filter((study) => {
  const route = `${slugifyStudyCategory(study.categoria)}/${study.slug}`;
  if (studyRoutes.has(route)) return false;
  studyRoutes.add(route);
  return true;
});
export const MOCK_ESTUDO_CATEGORIAS = [...new Map(
  MOCK_ESTUDOS.map((study) => {
    const slug = slugifyStudyCategory(study.categoria);
    return [slug, { slug, label: study.categoria }] as const;
  }),
).values()];
export {
  MOCK_DEVOCIONAIS,
  MOCK_DEVOCIONAIS_CANONICOS,
  getCanonicalDevotionalSlug,
} from './data/devocionais';
export { MOCK_MATERIAIS_COMPLETOS as MOCK_MATERIAIS } from './data/materiais';
export { MOCK_LIVROS_COMPLETOS as MOCK_LIVROS } from './data/livros';
export { MOCK_CONTEUDOS } from './data/conteudos';

// Constantes e Categorias (Mantidas aqui para configurações do site)
export const CATEGORIAS_ESTUDOS: { id: EstudoCategoria; slug: string; desc: string }[] = [
  { id: 'Bíblia', slug: 'biblia', desc: 'Introdução, panorama e doutrinas da Palavra' },
  { id: 'Teologia', slug: 'teologia', desc: 'Estudos profundos sobre os mistérios de Deus' },
  { id: 'Vida Cristã', slug: 'vida-crista', desc: 'Caminhada diária e santificação' },
  { id: 'Família', slug: 'familia', desc: 'Casamento, filhos e o lar cristão' },
  { id: 'Oração', slug: 'oracao', desc: 'Intimidade com o Senhor e intercessão' },
  { id: 'Fé', slug: 'fe', desc: 'Perseverança e milagres em meio às lutas' },
  { id: 'Evangelização', slug: 'evangelizacao', desc: 'Como compartilhar Jesus no dia a dia' },
  { id: 'Liderança', slug: 'lideranca', desc: 'Princípios para obreiros e ministros' },
  { id: 'Jovens', slug: 'jovens', desc: 'Temas contemporâneos e cristãos' },
  { id: 'Doutrina', slug: 'doutrina', desc: 'Os pilares inegociáveis da fé cristã' },
  { id: 'Personagens Bíblicos', slug: 'personagens-biblicos', desc: 'O que podemos aprender com heróis da fé' },
  { id: 'Antigo Testamento', slug: 'antigo-testamento', desc: 'A sombra dos bens vindouros' },
  { id: 'Novo Testamento', slug: 'novo-testamento', desc: 'A revelação do Cordeiro' },
  { id: 'Escatologia', slug: 'escatologia', desc: 'O fim dos tempos e o porvir' },
  { id: 'Espiritualidade', slug: 'espiritualidade', desc: 'Avivamento e dons espirituais' }
];

export const CATEGORIAS_MATERIAIS: { id: MaterialCategoria; desc: string; icon: string }[] = [
  { id: 'Esboços', desc: 'Estruturas analíticas e homiléticas para pregação', icon: 'FileText' },
  { id: 'Estudos Bíblicos', desc: 'Tratados e comentários temáticos detalhados', icon: 'BookOpen' },
  { id: 'Lições', desc: 'Roteiros de ensino bíblico e classes', icon: 'GraduationCap' },
  { id: 'Devocionais', desc: 'Coletâneas de meditações diárias comentadas', icon: 'Sparkles' },
  { id: 'Apostilas', desc: 'Cadernos de estudo sistemático e formação teológica', icon: 'BookMarked' },
  { id: 'Professores', desc: 'Planos de aula, dinâmicas e roteiros didáticos', icon: 'Users' },
  { id: 'Liderança', desc: 'Guias e orientações para pastores e líderes de ministério', icon: 'Compass' },
  { id: 'Evangelismo', desc: 'Folhetos digitais, argumentos e estratégias de discipulado', icon: 'Share2' }
];

export const MOCK_FERRAMENTAS: FerramentaItem[] = [
  {
    id: 'biblia-sagrada-bh',
    nome: 'BÍBLIA SAGRADA BH',
    subtitulo: 'Aplicativo Oficial para Android',
    descricao: 'Leia a Bíblia completa, acompanhe devocionais diários, ouça capítulos narrados com clareza, crie favoritos, configure lembretes e utilize o modo escuro sem distrações.',
    recursos: [
      'Texto bíblico completo e navegação ágil',
      'Devocionais diários com notificações',
      'Áudio dos capítulos para ouvir onde estiver',
      'Marcadores, favoritos e anotações pessoais',
      'Lembretes personalizados de leitura diária',
      'Modo escuro confortável para leitura noturna'
    ],
    logo: 'Smartphone',
    url: 'https://play.google.com/store/apps/details?id=br.com.bibliasagradabh.app',
    badge: 'App Oficial Google Play',
    tipo: 'Aplicativo'
  },
  {
    id: 'estuda-facil',
    nome: 'ESTUDA-FÁCIL',
    subtitulo: 'Plataforma de Organização de Estudos',
    descricao: 'Ambiente digital focado em simplificar a criação de esboços, catalogar tópicos bíblicos, fazer referências cruzadas e organizar anotações de aulas e sermões.',
    recursos: [
      'Editor de esboços com formatação bíblica',
      'Biblioteca temática de tópicos e referências',
      'Exportação para PDF e compartilhamento rápido',
      'Pastas por séries de pregações e temas'
    ],
    logo: 'BookOpenCheck',
    url: '#estuda-facil',
    badge: 'Ferramenta de Estudos',
    tipo: 'Plataforma Web'
  },
  {
    id: 'wipe-crm',
    nome: 'WIPE CRM',
    subtitulo: 'Gestão e Relacionamento Inteligente',
    descricao: 'Plataforma moderna de CRM para gestão de contatos, membros, acompanhamento de etapas, comunicação integrada e organização de fluxos ministeriais e corporativos.',
    recursos: [
      'Gestão centralizada de contatos e membros',
      'Pipelines visuais de acompanhamento',
      'Histórico de interações e tarefas',
      'Relatórios e métricas de engajamento'
    ],
    logo: 'Layers',
    url: '#wipe-crm',
    badge: 'CRM Integrado',
    tipo: 'Sistema CRM'
  }
];

export { LIVROS_BIBLICOS } from './data/livros-biblicos';

export const VERSICULOS_DEMO_EXEMPLOS: Record<string, { tituloCapitulo: string; versiculos: { numero: number; texto: string }[] }> = {
  'gn-1': {
    tituloCapitulo: 'Gênesis 1 — A Criação dos Céus e da Terra',
    versiculos: [
      { numero: 1, texto: 'No princípio, criou Deus os céus e a terra.' },
      { numero: 2, texto: 'A terra, porém, estava sem forma e vazia; havia trevas sobre a face do abismo, e o Espírito de Deus pairava sobre as águas.' },
      { numero: 3, texto: 'Disse Deus: Haja luz; e houve luz.' },
      { numero: 4, texto: 'E viu Deus que a luz era boa; e fez separação entre a luz e as trevas.' },
      { numero: 5, texto: 'Chamou Deus à luz Dia e às trevas, Noite. Houve tarde e manhã, o primeiro dia.' }
    ]
  },
  'sl-23': {
    tituloCapitulo: 'Salmos 23 — O Senhor é o Meu Pastor',
    versiculos: [
      { numero: 1, texto: 'O Senhor é o meu pastor; nada me faltará.' },
      { numero: 2, texto: 'Ele me faz repousar em pastos verdejantes; leva-me mansamente a águas mansas.' },
      { numero: 3, texto: 'Refrigera a minha alma; guia-me pelas veredas da justiça por amor do seu nome.' },
      { numero: 4, texto: 'Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam.' },
      { numero: 5, texto: 'Preparas uma mesa perante mim na presença dos meus inimigos; unges a minha cabeça com óleo, o meu cálice transborda.' },
      { numero: 6, texto: 'Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na Casa do Senhor por longos dias.' }
    ]
  },
  'jo-1': {
    tituloCapitulo: 'João 1 — O Verbo que se Fez Carne',
    versiculos: [
      { numero: 1, texto: 'No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.' },
      { numero: 2, texto: 'Ele estava no princípio com Deus.' },
      { numero: 3, texto: 'Todas as coisas foram feitas por intermédio dele, e, sem ele, nada do que foi feito se fez.' },
      { numero: 4, texto: 'Nele estava a vida, e a vida era a luz dos homens.' },
      { numero: 5, texto: 'A luz resplandece nas trevas, e as trevas não prevaleceram contra ela.' }
    ]
  }
};

export const SERIE_LICOES = {
  titulo: 'O Deus da Aliança',
  subtitulo: 'Advertências, promessas e bênçãos no livro de Deuteronômio',
  livro: 'Deuteronômio',
  totalLicoes: 13,
  descricao: 'Uma jornada sistemática pelas exortações de Moisés às portas da Terra Prometida, revelando a fidelidade incondicional de Deus e a relevância ética e espiritual da Aliança para o discípulo de Cristo hoje.'
};
