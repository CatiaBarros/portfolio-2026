// Prémios e distinções. Uma entrada por prémio.
// Cada trabalho premiado liga-se à folha de trabalhos pelo `slug` (coluna slug):
// se o slug existir na folha, o cartão desse trabalho mostra o prémio.

type T = { pt: string; en: string };

export type AwardWork = { slug: string; title: T; url: string };

export type Award = {
  year: string;
  award: T;            // nome completo do prémio (CV)
  short: string;       // nome curto (cartão do trabalho)
  prize: T;            // tipo de distinção
  category?: T;
  works: AwardWork[];
};

export const awards: Award[] = [
  {
    year: '2026',
    award: { pt: 'Prémios de Ciberjornalismo ObCiber 2026', en: 'ObCiber Cyberjournalism Awards 2026' },
    short: 'ObCiber 2026',
    prize: { pt: 'Prémio do júri', en: 'Jury prize' },
    category: { pt: 'Infografia Digital', en: 'Digital Infographics' },
    works: [
      { slug: 'retrato-concelhos', title: { pt: 'Trace o retrato do seu município', en: "Draw your municipality's portrait" }, url: 'https://multimedia.expresso.pt/retratoconcelhosportugal2025/' },
    ],
  },
  {
    year: '2026',
    award: { pt: 'Prémios de Ciberjornalismo ObCiber 2026', en: 'ObCiber Cyberjournalism Awards 2026' },
    short: 'ObCiber 2026',
    prize: { pt: 'Prémio do público', en: 'Public choice prize' },
    category: { pt: 'Infografia Digital', en: 'Digital Infographics' },
    works: [
      { slug: 'onde-vive', title: { pt: 'Onde vive?', en: 'Where do you live?' }, url: 'https://multimedia.expresso.pt/incendiosportugal' },
    ],
  },
  {
    year: '2026',
    award: { pt: 'Prémio Jornalismo de Dados SPE 2025', en: 'SPE Data Journalism Award 2025' },
    short: 'Jornalismo de Dados SPE',
    prize: { pt: 'Vencedor', en: 'Winner' },
    works: [
      { slug: 'portugal-distante', title: { pt: 'Portugal Distante (série)', en: 'Portugal Distante (series)' }, url: 'https://expresso.pt/dados/2026-12-08-quanto-tempo-demora-a-chegar-ao-hospital-a-escola-ao-banco-ou-ao-cinema-mais-proximo--veja-aqui-a-serie-portugal-distante-a0410210' },
    ],
  },
  {
    year: '2026',
    award: { pt: '27.º European Newspaper Award', en: '27th European Newspaper Award' },
    short: 'European Newspaper Award',
    prize: { pt: 'Award of Excellence', en: 'Award of Excellence' },
    works: [
      { slug: 'retrato-portugal', title: { pt: 'Trace o retrato do país', en: "Draw the country's portrait" }, url: 'https://multimedia.expresso.pt/retratoportugal2025/' },
      { slug: 'antes-depois-pandemia', title: { pt: 'Como a pandemia marcou o país', en: 'How the pandemic marked the country' }, url: 'https://multimedia.expresso.pt/antesedepoispandemia/' },
    ],
  },
];

export const awardsFor = (slug: string) =>
  awards.filter(a => a.works.some(w => w.slug === slug));
