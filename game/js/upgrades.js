// Six garden upgrades: three already built on the cover morning,
// three still to save for. Each one bends a rule of the day cycle.
export const UPGRADES = [
  { id: 'can',       icon: '🪣', name: 'Copper Can',    desc: 'Watering +18 moisture',   price: 0,   built: true },
  { id: 'compost',   icon: '♻️', name: 'Compost Bin',   desc: 'Compost +30 fertility',   price: 0,   built: true },
  { id: 'lanterns',  icon: '🏮', name: 'Lantern Rows',  desc: 'Festival orders +15%',    price: 0,   built: true },
  { id: 'drip',      icon: '💧', name: 'Drip Lines',    desc: 'Beds dry 40% slower',     price: 420, built: false },
  { id: 'bees',      icon: '🐝', name: 'Bee Hive',      desc: 'Flowers grade +1 ★',      price: 380, built: false },
  { id: 'coldframe', icon: '🪟', name: 'Glass Coldframe', desc: 'Frost slows growth less', price: 650, built: false },
];

export function upgradeById(id) {
  return UPGRADES.find((u) => u.id === id) || null;
}

export function hasUpgrade(state, id) {
  return state.upgrades.includes(id);
}
