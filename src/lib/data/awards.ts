// Prémios e distinções. Uma entrada por prémio.
// `slug` liga o prémio ao trabalho na folha de trabalhos (coluna slug):
// se o slug existir na folha, o cartão do trabalho mostra o prémio.

export type Award = {
  slug: string;
  year: string;
  award: string;                     // nome do prémio
  short: string;                     // nome curto, para o cartão do trabalho
  prize: { pt: string; en: string }; // tipo de distinção
  category: { pt: string; en: string };
  work: { pt: string; en: string };  // título do trabalho premiado
  url: string;
};

export const awards: Award[] = [
  {
    slug: 'retrato-concelhos',
    year: '2026',
    award: 'Prémios de Ciberjornalismo ObCiber 2026',
    short: 'ObCiber 2026',
    prize: { pt: 'Prémio do júri', en: 'Jury prize' },
    category: { pt: 'Infografia Digital', en: 'Digital Infographics' },
    work: { pt: 'Trace o retrato do seu município', en: "Draw your municipality's portrait" },
    url: 'https://multimedia.expresso.pt/retratoconcelhosportugal2025/',
  },
  {
    slug: 'onde-vive',
    year: '2026',
    award: 'Prémios de Ciberjornalismo ObCiber 2026',
    short: 'ObCiber 2026',
    prize: { pt: 'Prémio do público', en: 'Public choice prize' },
    category: { pt: 'Infografia Digital', en: 'Digital Infographics' },
    work: { pt: 'Onde vive?', en: 'Where do you live?' },
    url: 'https://multimedia.expresso.pt/incendiosportugal',
  },
];

export const awardsFor = (slug: string) => awards.filter(a => a.slug === slug);
