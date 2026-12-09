// Prémios e distinções. Uma entrada por prémio.
// Cada trabalho premiado liga-se à folha de trabalhos pelo `slug` (coluna slug):
// se o slug existir na folha, o cartão desse trabalho mostra o prémio.

type T = { pt: string; en: string };

export type AwardWork = { slug: string; title: T; url: string };

export type Award = {
  year: string;
  award: T;            // nome completo do prémio (CV)
  short: T;            // nome curto (cartão do trabalho)
  prize?: T;           // tipo de distinção (opcional)
  category?: T;
  works: AwardWork[];
};

export const awards: Award[] = [
  {
    year: '2026',
    award: { pt: 'Prémios de Ciberjornalismo ObCiber 2026', en: 'ObCiber Cyberjournalism Awards 2026' },
    short: { pt: 'ObCiber 2026', en: 'ObCiber 2026' },
    prize: { pt: 'Prémio do júri', en: 'Jury prize' },
    category: { pt: 'Infografia Digital', en: 'Digital Infographics' },
    works: [
      { slug: 'retrato-concelhos', title: { pt: 'Trace o retrato do seu município: explore oito gráficos para descobrir se realmente conhece o seu concelho', en: "Draw your municipality's portrait: eight charts to test how well you know your council" }, url: 'https://multimedia.expresso.pt/retratoconcelhosportugal2025/' },
    ],
  },
  {
    year: '2026',
    award: { pt: 'Prémios de Ciberjornalismo ObCiber 2026', en: 'ObCiber Cyberjournalism Awards 2026' },
    short: { pt: 'ObCiber 2026', en: 'ObCiber 2026' },
    prize: { pt: 'Prémio do público', en: 'Public choice prize' },
    category: { pt: 'Infografia Digital', en: 'Digital Infographics' },
    works: [
      { slug: 'onde-vive', title: { pt: 'Nunca se tinham apagado tantos fogos, mas Portugal continua a arder: escolha o concelho e veja como foram os últimos dez anos', en: 'Never have so many fires been put out, yet Portugal keeps burning: pick your municipality and see the last ten years' }, url: 'https://multimedia.expresso.pt/incendiosportugal' },
    ],
  },
  {
    year: '2026',
    award: { pt: 'Prémio de Jornalismo de Dados da Sociedade Portuguesa de Estatística', en: 'Portuguese Statistical Society Data Journalism Award' },
    short: { pt: 'Prémio de Jornalismo de Dados da Sociedade Portuguesa de Estatística', en: 'Portuguese Statistical Society Data Journalism Award' },
    works: [
      { slug: 'portugal-distante', title: { pt: 'Quanto tempo demora a chegar ao hospital, à escola, ao banco ou ao cinema mais próximo? A série “Portugal Distante”', en: 'How long does it take to reach the nearest hospital, school, bank or cinema? The “Portugal Distante” series' }, url: 'https://expresso.pt/dados/2026-12-08-quanto-tempo-demora-a-chegar-ao-hospital-a-escola-ao-banco-ou-ao-cinema-mais-proximo--veja-aqui-a-serie-portugal-distante-a0410210' },
    ],
  },
  {
    year: '2026',
    award: { pt: 'European Newspaper Award', en: 'European Newspaper Award' },
    short: { pt: 'European Newspaper Award', en: 'European Newspaper Award' },
    works: [
      { slug: 'retrato-portugal', title: { pt: 'Trace o retrato do país: será mesmo como pensa que é?', en: "Draw the country's portrait: is it really how you think it is?" }, url: 'https://multimedia.expresso.pt/retratoportugal2025/' },
      { slug: 'antes-depois-pandemia', title: { pt: 'Como a pandemia marcou o país: o antes e o depois em 25 gráficos', en: 'How the pandemic marked the country: before and after in 25 charts' }, url: 'https://multimedia.expresso.pt/antesedepoispandemia/' },
    ],
  },
];

export const awardsFor = (slug: string) =>
  awards.filter(a => a.works.some(w => w.slug === slug));
