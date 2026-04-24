export const genres = [
  { id: 'chanko', name: 'ちゃんこ・和食', icon: '🍲' },
  { id: 'ramen', name: 'ラーメン・つけ麺', icon: '🍜' },
  { id: 'cafe', name: 'カフェ・スイーツ', icon: '☕️' },
  { id: 'izakaya', name: '居酒屋・バル', icon: '🍶' },
  { id: 'meat', name: '肉料理', icon: '🥩' },
  { id: 'omakase', name: 'おまかせ', icon: '🎲' }
];

export interface Restaurant {
  id: string;
  name: string;
  genre: string;
  rating: number;
  imageUrl: string;
  mapUrl: string;
}

// Mocking the restaurant data 
const MOCK_RESTAURANTS: Record<string, Restaurant[]> = {
  chanko: [
    { id: 'c1', name: 'ちゃんこ巴潟 本店', genre: 'ちゃんこ・和食', rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4859?w=500&q=80', mapUrl: 'https://maps.google.com/?q=ちゃんこ巴潟' },
    { id: 'c2', name: '割烹 吉葉', genre: 'ちゃんこ・和食', rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1614548480352-7fd16550bf22?w=500&q=80', mapUrl: 'https://maps.google.com/?q=割烹吉葉' },
    { id: 'c3', name: 'ちゃんこ霧島 両国本店', genre: 'ちゃんこ・和食', rating: 3.9, imageUrl: 'https://images.unsplash.com/photo-1580828551694-de48239e24ff?w=500&q=80', mapUrl: 'https://maps.google.com/?q=ちゃんこ霧島' },
    { id: 'c4', name: '両国橋茶屋', genre: '和食', rating: 3.8, imageUrl: 'https://images.unsplash.com/photo-1544378730-8b5afcb20afc?w=500&q=80', mapUrl: 'https://maps.google.com/?q=両国橋茶屋' },
    { id: 'c5', name: 'ちゃんこ川崎', genre: 'ちゃんこ・和食', rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80', mapUrl: 'https://maps.google.com/?q=ちゃんこ川崎' },
  ],
  ramen: [
    { id: 'r1', name: '麺屋ごとう', genre: 'ラーメン', rating: 4.0, imageUrl: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=500&q=80', mapUrl: 'https://maps.google.com/?q=麺屋ごとう' },
    { id: 'r2', name: 'つけ麺屋 ごんろく', genre: 'つけ麺', rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80', mapUrl: 'https://maps.google.com/?q=つけ麺屋ごんろく' },
    { id: 'r3', name: 'らーめん 鴨と葱', genre: 'ラーメン', rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=500&q=80', mapUrl: 'https://maps.google.com/?q=らーめん鴨と葱' },
    { id: 'r4', name: 'まる玉 両国本店', genre: 'ラーメン', rating: 3.8, imageUrl: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=500&q=80', mapUrl: 'https://maps.google.com/?q=まる玉両国本店' },
  ],
  cafe: [
    { id: 'cf1', name: 'マキネスティコーヒー', genre: 'カフェ・スイーツ', rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&q=80', mapUrl: 'https://maps.google.com/?q=マキネスティコーヒー' },
    { id: 'cf2', name: '両国テラスカフェ', genre: 'カフェ・スイーツ', rating: 3.9, imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80', mapUrl: 'https://maps.google.com/?q=両国テラスカフェ' },
    { id: 'cf3', name: 'チルトコ', genre: 'カフェ・スイーツ', rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80', mapUrl: 'https://maps.google.com/?q=チルトコ' },
  ],
  izakaya: [
    { id: 'i1', name: 'ポパイ', genre: '居酒屋・バル', rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500&q=80', mapUrl: 'https://maps.google.com/?q=麦酒倶楽部ポパイ' },
    { id: 'i2', name: '両国横丁', genre: '居酒屋・バル', rating: 3.7, imageUrl: 'https://images.unsplash.com/photo-1533038590840-1cde6e22f256?w=500&q=80', mapUrl: 'https://maps.google.com/?q=両国横丁' },
    { id: 'i3', name: 'ニュー鳥熊', genre: '居酒屋・バル', rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=500&q=80', mapUrl: 'https://maps.google.com/?q=ニュー鳥熊' },
  ],
  meat: [
    { id: 'm1', name: '焼肉 仁', genre: '肉料理', rating: 4.0, imageUrl: 'https://images.unsplash.com/photo-1544025162-d76f60b52df8?w=500&q=80', mapUrl: 'https://maps.google.com/?q=焼肉仁' },
    { id: 'm2', name: 'ステーキしま', genre: '肉料理', rating: 3.9, imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80', mapUrl: 'https://maps.google.com/?q=ステーキしま' },
    { id: 'm3', name: '肉バル MARU', genre: '肉料理', rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500&q=80', mapUrl: 'https://maps.google.com/?q=肉バルMARU' },
  ]
};

export const fetchRestaurants = async (genreId: string): Promise<Restaurant[]> => {
  // Simulate network delay for WOW effect
  await new Promise(resolve => setTimeout(resolve, 800));

  let results: Restaurant[] = [];
  if (genreId === 'omakase') {
    Object.values(MOCK_RESTAURANTS).forEach(list => {
      results = [...results, ...list];
    });
  } else {
    results = MOCK_RESTAURANTS[genreId] || [];
    // If not enough, borrow from omakase to make the demo fuller
    if (results.length < 9) {
      const extra = Object.values(MOCK_RESTAURANTS).flat();
      results = [...results, ...extra].filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
    }
  }

  // Filter 3.5+
  const filtered = results.filter(r => r.rating >= 3.5);
  
  // Shuffle and pick up to 9
  const shuffled = filtered.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 9);
};
