// The fourteen crops of Loam & Lantern: each pays off on its own schedule,
// loves one season (in-season harvests sell for +25%) and has its own shape.
export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];

export const CROPS = [
  { id: 'carrot',     name: 'Carrot',     icon: '🥕', days: 4,  seed: 12, sell: 34,  season: 'Spring', color: '#f2762e', leaf: '#4e9b47', shape: 'root' },
  { id: 'pea',        name: 'Sweet Pea',  icon: '🫛', days: 5,  seed: 14, sell: 42,  season: 'Spring', color: '#7ac74f', leaf: '#3e8e4f', shape: 'vine' },
  { id: 'strawberry', name: 'Strawberry', icon: '🍓', days: 6,  seed: 22, sell: 78,  season: 'Summer', color: '#e63b4e', leaf: '#357a3d', shape: 'berry' },
  { id: 'tomato',     name: 'Tomato',     icon: '🍅', days: 7,  seed: 20, sell: 72,  season: 'Summer', color: '#d93a2b', leaf: '#2f7d3a', shape: 'vine' },
  { id: 'corn',       name: 'Sweet Corn', icon: '🌽', days: 8,  seed: 18, sell: 66,  season: 'Summer', color: '#f7c948', leaf: '#5da244', shape: 'tall' },
  { id: 'pepper',     name: 'Pepper',     icon: '🫑', days: 7,  seed: 24, sell: 88,  season: 'Summer', color: '#3fae5a', leaf: '#2e7d46', shape: 'round' },
  { id: 'eggplant',   name: 'Eggplant',   icon: '🍆', days: 9,  seed: 30, sell: 118, season: 'Summer', color: '#7b3fa0', leaf: '#3c7a44', shape: 'round' },
  { id: 'sunflower',  name: 'Sunflower',  icon: '🌻', days: 10, seed: 26, sell: 110, season: 'Summer', color: '#ffb300', leaf: '#4e8f3a', shape: 'flower' },
  { id: 'basil',      name: 'Basil',      icon: '🌿', days: 3,  seed: 8,  sell: 26,  season: 'Summer', color: '#58b368', leaf: '#2e8b57', shape: 'herb' },
  { id: 'melon',      name: 'Lantern Melon', icon: '🍈', days: 12, seed: 44, sell: 190, season: 'Summer', color: '#b8d94e', leaf: '#4a8f3c', shape: 'round' },
  { id: 'pumpkin',    name: 'Pumpkin',    icon: '🎃', days: 11, seed: 36, sell: 156, season: 'Autumn', color: '#e67e22', leaf: '#557d33', shape: 'round' },
  { id: 'potato',     name: 'Potato',     icon: '🥔', days: 6,  seed: 10, sell: 36,  season: 'Autumn', color: '#c8a165', leaf: '#4e8f47', shape: 'root' },
  { id: 'grape',      name: 'Grape',      icon: '🍇', days: 12, seed: 48, sell: 205, season: 'Autumn', color: '#8e44ad', leaf: '#3f7d3a', shape: 'vine' },
  { id: 'garlic',     name: 'Garlic',     icon: '🧄', days: 9,  seed: 16, sell: 64,  season: 'Winter', color: '#e8e0cc', leaf: '#6aa84f', shape: 'root' },
];

export function cropById(id) {
  return CROPS.find((c) => c.id === id) || null;
}

export function isInSeason(crop, season) {
  return crop.season === season;
}

// What one harvested unit is worth right now, in-season bonus included.
export function unitPrice(crop, season, gradeStars) {
  const seasonBonus = isInSeason(crop, season) ? 1.25 : 1;
  const gradeBonus = [0.7, 0.85, 1, 1.3][gradeStars] || 1;
  return Math.round(crop.sell * seasonBonus * gradeBonus);
}
