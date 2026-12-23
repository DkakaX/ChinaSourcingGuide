// Stable topic IDs also used for analytics. Add newly approved article slugs here.
export const shenzhenTopics = [
  { id: 'markets', label: 'Business & Markets', intro: 'Discover trading districts, wholesale markets and exhibition venues for your next business trip.', placeCategories: ['wholesale_market', 'exhibition_venue', 'business_district', 'business_institution'], articleIds: ['shenzhen-huaqiangbei-electronics-market-guide', 'shenzhen-huaqiangbei-electronics-market', 'shenzhen-convention-exhibition-centers-guide', 'shenzhen-shuibei-jewelry-market-guide'] },
  { id: 'industries', label: 'Industries & Technology', intro: 'Explore Shenzhen’s innovation ecosystem, industrial clusters, logistics and company campuses.', placeCategories: ['industrial_cluster', 'company_cluster', 'logistics_hub'], articleIds: ['shenzhen-yantian-port-guide'] },
  { id: 'food', label: 'Food & Local Flavors', intro: 'Get to know the dishes people enjoy in Shenzhen and the stories behind them.', placeCategories: [], articleIds: ['shenzhen-coconut-chicken-guide', 'shenzhen-chaoshan-beef-hotpot-guide', 'shenzhen-guangming-squab-guide'] },
  { id: 'entertainment', label: 'Entertainment', intro: 'Discover theme parks and things to do between business meetings.', placeCategories: ['attraction'], articleIds: ['shenzhen-happy-valley-roller-coasters', 'shenzhen-window-of-the-world-guide', 'shenzhen-bay-park-guide', 'shenzhen-bird-migration-season-guide'] },
  { id: 'culture', label: 'Culture & History', intro: 'Explore local heritage, art and cultural attractions.', placeCategories: ['cultural_site'], articleIds: ['shenzhen-window-of-the-world-guide', 'shenzhen-dafen-oil-painting-village-guide'] },
  { id: 'transport', label: 'Transportation', intro: 'Find the transport hubs that connect Shenzhen with the rest of China and Hong Kong.', placeCategories: ['transport_hub'], articleIds: ['shenzhen-north-railway-station-guide'] },
];

export function getShenzhenTopic(slug?: string) {
  return shenzhenTopics.find(topic => slug && topic.articleIds.includes(slug));
}
