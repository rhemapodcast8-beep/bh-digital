/** @type {import('next').NextConfig} */
const historicalAdultSlugs = [
  '01-deuteronomio-o-livro-da-alianca',
  '02-recapitulando-a-jornada-no-deserto',
  '03-a-fidelidade-de-deus-diante-da-infidelidade-de-israel',
  '04-o-chamado-a-obediencia',
  '05-o-grande-mandamento',
  '06-a-alianca-e-as-bencaos-da-obediencia',
  '07-maldicoes-e-bencaos-da-alianca',
  '08-escolhendo-a-vida-ou-a-morte',
  '09-a-sucessao-de-moises',
  '10-o-cantico-de-moises-advertencia-e-esperanca',
  '11-a-bencao-final-de-moises',
  '12-a-morte-de-moises-e-a-continuidade-da-promessa',
  '13-o-cumprimento-de-deuteronomio-em-cristo',
];

const historicalAdultAliases: Record<string, string> = {
  '02-moises-e-a-nova-geracao': '02-recapitulando-a-jornada-no-deserto',
  '03-o-resumo-da-lei': '03-a-fidelidade-de-deus-diante-da-infidelidade-de-israel',
  '04-lembrando-o-passado': '04-o-chamado-a-obediencia',
  '05-a-alianca-no-horebe': '05-o-grande-mandamento',
  '06-o-perigo-da-idolatria': '06-a-alianca-e-as-bencaos-da-obediencia',
  '07-a-eleicao-de-israel': '07-maldicoes-e-bencaos-da-alianca',
  '08-as-bencaos-da-obediencia': '08-escolhendo-a-vida-ou-a-morte',
  '09-a-terra-prometida': '09-a-sucessao-de-moises',
  '10-a-justica-social-na-lei': '10-o-cantico-de-moises-advertencia-e-esperanca',
  '11-profetas-sacerdotes-e-reis': '11-a-bencao-final-de-moises',
  '12-a-renovacao-da-alianca': '12-a-morte-de-moises-e-a-continuidade-da-promessa',
  '13-a-morte-de-moises': '13-o-cumprimento-de-deuteronomio-em-cristo',
};

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
  async redirects() {
    return [
      ...historicalAdultSlugs.map((slug) => ({
        source: `/licoes/${slug}`,
        destination: `/licoes/adultos/arquivo/${slug}`,
        permanent: true,
      })),
      ...Object.entries(historicalAdultAliases).map(([alias, slug]) => ({
        source: `/licoes/${alias}`,
        destination: `/licoes/adultos/arquivo/${slug}`,
        permanent: true,
      })),
      {
        source: '/conteudos/identidade-em-cristo',
        destination: '/estudos/jovens/identidade-em-cristo',
        permanent: true,
      },
      {
        source: '/conteudos/o-tempo-de-deus-e-perfeito',
        destination: '/devocionais/o-tempo-de-deus-e-perfeito',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/en',
        destination: '/',
      },
      {
        source: '/en/:path*',
        destination: '/:path*',
      },
      {
        source: '/es',
        destination: '/',
      },
      {
        source: '/es/:path*',
        destination: '/:path*',
      },
    ];
  },
};

export default nextConfig;
