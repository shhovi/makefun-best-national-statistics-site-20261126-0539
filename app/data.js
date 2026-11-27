// Every figure shown on the site lives here, with its source and year.
// Values are published statistics, rounded for display; definitions say
// exactly what each number counts so a reader can cite it correctly.

export const CATEGORIES = [
  { id: 'people', label: 'People' },
  { id: 'economy', label: 'Economy & Work' },
  { id: 'health-education', label: 'Health & Education' },
  { id: 'digital', label: 'Digital & Infrastructure' },
];

export const INDICATORS = [
  {
    id: 'population',
    name: 'Total population',
    category: 'people',
    unit: 'million people',
    decimals: 2,
    series: [[2022, 278.83], [2023, 281.19], [2024, 283.49], [2025, 285.72]],
    source: 'United Nations, World Population Prospects 2024 (via World Bank WDI)',
    definition: 'Mid-year estimate of everyone living in Indonesia, citizens and residents alike. Indonesia is the fourth most populous country in the world.',
    use: 'The denominator behind almost every rate on this site. Journalists and planners use it to turn counts into per-person figures and to size markets, schools and clinics.',
  },
  {
    id: 'urban-share',
    name: 'People living in cities',
    category: 'people',
    unit: '% of population',
    decimals: 1,
    series: [[2024, 58.8], [2025, 59.4]],
    breakdown: [['Urban', 59.4], ['Rural', 40.6]],
    breakdownNote: 'Share of the population in 2025; the rural share is the remainder.',
    source: 'World Bank, World Development Indicators',
    definition: 'Share of the population living in areas each country classifies as urban. The urban share passes half the population and keeps rising slowly.',
    use: 'Housing, transport and retail decisions follow this split. A rising urban share means demand concentrates in metropolitan areas such as Greater Jakarta, Surabaya and Bandung.',
  },
  {
    id: 'age-structure',
    name: 'Age structure',
    category: 'people',
    unit: '% of population',
    decimals: 1,
    series: [[2024, 68.1]],
    breakdown: [['Aged 0–14', 24.6], ['Aged 15–64', 68.1], ['Aged 65+', 7.3]],
    breakdownNote: 'Shares of the 2024 population; the 15–64 share is the remainder after the other two.',
    source: 'United Nations, World Population Prospects 2024',
    definition: 'How the population splits between children, working-age adults and older people. The headline figure is the working-age share, aged 15–64.',
    use: 'A large working-age share is Indonesia’s demographic bonus: more potential workers per dependent. Employers and pension planners read this split before the totals.',
  },
  {
    id: 'gdp-growth',
    name: 'Economic growth (GDP)',
    category: 'economy',
    unit: '% per year',
    decimals: 2,
    series: [[2020, -2.07], [2021, 3.69], [2022, 5.31], [2023, 5.05], [2024, 5.03]],
    source: 'BPS — Statistics Indonesia, national accounts',
    definition: 'Year-on-year change in real gross domestic product. The 2020 contraction was the COVID-19 shock; growth returned to about 5% a year from 2022.',
    use: 'The single best summary of whether the economy is expanding. Compare it with population growth of about 0.8% a year to see income per person rising.',
  },
  {
    id: 'unemployment',
    name: 'Unemployment rate',
    category: 'economy',
    unit: '% of labour force',
    decimals: 2,
    series: [[2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91]],
    source: 'BPS — Statistics Indonesia, Labour Force Survey (August)',
    definition: 'Open unemployment: people without work who are available for and seeking work, as a share of the labour force, measured each August.',
    use: 'Falling unemployment with 5% growth means jobs are being created. Jobseekers should read it beside the poverty rate: work quality matters, not only work counts.',
  },
  {
    id: 'poverty',
    name: 'Poverty rate',
    category: 'economy',
    unit: '% of population',
    decimals: 1,
    series: [[2020, 10.2], [2021, 9.7], [2022, 9.6], [2023, 9.4], [2024, 8.6]],
    source: 'BPS — Statistics Indonesia, Socioeconomic Survey (September)',
    definition: 'Share of people living below the national poverty line, set from the cost of basic food and non-food needs, measured each September.',
    use: 'The headline test of whether growth reaches households. Social programmes are targeted using this rate and the count behind it, about 24 million people in 2024.',
  },
  {
    id: 'gdp-per-capita',
    name: 'GDP per person',
    category: 'economy',
    unit: 'US$ per year',
    decimals: 0,
    series: [[2023, 4860], [2024, 4960]],
    source: 'BPS — Statistics Indonesia, national accounts',
    definition: 'Nominal GDP divided by population: average economic output per person. Indonesia’s 2024 GDP was Rp22,139 trillion, or US$4,960 per person.',
    use: 'Puts Indonesia in the World Bank’s upper-middle-income group. Use it to compare living standards across countries, then check the poverty rate for distribution.',
  },
  {
    id: 'life-expectancy',
    name: 'Life expectancy at birth',
    category: 'health-education',
    unit: 'years',
    decimals: 1,
    series: [[2023, 71.1], [2024, 71.3]],
    breakdown: [['Women', 73.4], ['Men', 69.2], ['Everyone', 71.3]],
    breakdownNote: 'Years a newborn could expect to live at 2024 mortality rates.',
    source: 'World Bank, World Development Indicators',
    definition: 'Average years a newborn would live if today’s death rates stayed unchanged. Women outlive men by about four years.',
    use: 'A compact summary of health across a whole lifetime. Health planners track the gap to the world average of about 73.5 years to size prevention and care.',
  },
  {
    id: 'tertiary-enrolment',
    name: 'University enrolment',
    category: 'health-education',
    unit: '% gross enrolment',
    decimals: 1,
    series: [[2023, 44.9]],
    breakdown: [['Indonesia', 44.9], ['World', 43.2]],
    breakdownNote: 'Gross enrolment in tertiary education, 2023; the world figure is the global average.',
    source: 'World Bank, World Development Indicators',
    definition: 'Students enrolled in universities and colleges as a share of the population in the five years after secondary school. It can pass 100% because older students count too.',
    use: 'Indonesia now enrols slightly above the world average. Employers read this beside unemployment to judge the supply of graduate skills.',
  },
  {
    id: 'literacy',
    name: 'Adult literacy',
    category: 'health-education',
    unit: '% of adults',
    decimals: 0,
    series: [[2020, 96]],
    breakdown: [['Adults (2020)', 96], ['Youth 15–24 (2022)', 93.8]],
    breakdownNote: 'Share who can read and write a short, simple statement about everyday life.',
    source: 'World Bank, World Development Indicators',
    definition: 'Share of people aged 15 and over who can read and write. Near-universal adult literacy is the base under every other education figure.',
    use: 'For publishers, banks and public services, 96% literacy means written information reaches almost everyone — but the remaining 4% still needs audio and in-person channels.',
  },
  {
    id: 'internet-users',
    name: 'Internet users',
    category: 'digital',
    unit: '% of population',
    decimals: 1,
    series: [[2024, 72.8]],
    breakdown: [['Indonesia', 72.8], ['East Asia & Pacific median', 84.2]],
    breakdownNote: 'Share who used the internet in the last three months, 2024.',
    source: 'World Bank, World Development Indicators',
    definition: 'Share of the population who used the internet from any device in the previous three months. That is about 206 million people online in 2024.',
    use: 'The reach ceiling for digital services. Anyone building an app or a public service should plan for the roughly one in four people still offline.',
  },
  {
    id: 'mobile-subscriptions',
    name: 'Mobile subscriptions',
    category: 'digital',
    unit: 'per 100 people',
    decimals: 1,
    series: [[2024, 122.5]],
    breakdown: [['Indonesia', 122.5], ['World', 110.4]],
    breakdownNote: 'Active mobile subscriptions per 100 people, 2024. Above 100 means many people hold more than one SIM.',
    source: 'World Bank, World Development Indicators',
    definition: 'Active mobile phone subscriptions for every 100 people. Indonesia has more subscriptions than people because second SIMs and data-only lines are common.',
    use: 'Shows mobile-first design is safe in Indonesia: phones, not fixed lines, are how most people connect. Fixed broadband is only 4.9 per 100 people.',
  },
  {
    id: 'electricity-access',
    name: 'Access to electricity',
    category: 'digital',
    unit: '% of population',
    decimals: 1,
    series: [[2023, 99.4]],
    breakdown: [['Indonesia', 99.4], ['World', 91.6]],
    breakdownNote: 'Share of the population with an electricity connection, 2023.',
    source: 'World Bank, World Development Indicators',
    definition: 'Share of people with access to electricity at home. Indonesia is close to universal access, ahead of the world average.',
    use: 'Near-universal electricity underpins everything from cold chains to home study. The remaining gap concentrates in remote eastern islands.',
  },
];

export const ISLAND_SHARES = [
  { name: 'Java', share: 56.1, note: 'Home to Jakarta, Surabaya and Bandung; the political and economic centre.' },
  { name: 'Sumatra', share: 21.7, note: 'Plantations, energy and the fast-growing city of Medan.' },
  { name: 'Sulawesi', share: 7.4, note: 'Makassar anchors trade across the eastern archipelago.' },
  { name: 'Kalimantan', share: 6.1, note: 'The Indonesian part of Borneo; forestry, mining and the new capital region.' },
  { name: 'Bali & Nusa Tenggara', share: 5.6, note: 'Tourism-centred islands east of Java.' },
  { name: 'Maluku & Papua', share: 3.2, note: 'The far east: resource-rich and the least densely settled.' },
];

export const COUNTRY_FACTS = [
  { label: 'Provinces', value: '38', note: 'Provincial governments from Aceh to Papua.' },
  { label: 'Capital', value: 'Jakarta', note: 'In the most populous metropolitan region, Greater Jakarta.' },
  { label: 'Population density', value: '156 / km²', note: 'People per square kilometre of land, 2024 (UN). Java is far denser than the east.' },
  { label: 'World population rank', value: '4th', note: 'Behind India, China and the United States.' },
];

export const SOURCES = [
  {
    name: 'BPS — Statistics Indonesia',
    detail: 'National accounts (GDP), the August Labour Force Survey (unemployment), the September Socioeconomic Survey (poverty) and the 2020 Population Census (island shares).',
  },
  {
    name: 'World Bank, World Development Indicators',
    detail: 'Internationally comparable series for life expectancy, enrolment, literacy, internet use, subscriptions and electricity access, shown with each figure’s latest available year.',
  },
  {
    name: 'United Nations, World Population Prospects 2024',
    detail: 'Population totals, the urban share base and the age structure. Mid-year estimates; the 2025 population figure is the medium-variant projection.',
  },
];

export function indicatorById(id) {
  return INDICATORS.find((item) => item.id === id) || null;
}

export function latestPoint(indicator) {
  return indicator.series[indicator.series.length - 1];
}

export function formatValue(indicator, value) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: indicator.decimals,
    maximumFractionDigits: indicator.decimals,
  });
}

export function changeText(indicator) {
  const first = indicator.series[0];
  const last = latestPoint(indicator);
  if (first[0] === last[0]) return `Latest figure, ${last[0]}`;
  const delta = last[1] - first[1];
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : '±';
  const amount = Math.abs(delta).toLocaleString('en-US', {
    minimumFractionDigits: indicator.decimals,
    maximumFractionDigits: indicator.decimals,
  });
  return `${sign}${amount} since ${first[0]}`;
}
