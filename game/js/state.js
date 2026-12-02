// One seeded morning: Summer Day 14, beds at every stage of growth,
// a basket already worth selling and orders already on the board.
import { openingOrders } from './orders.js';
import { openingJobProgress } from './jobs.js';

export const TOOLS = [
  { id: 'plant',   icon: '🌱', name: 'Plant',   key: '1' },
  { id: 'water',   icon: '🪣', name: 'Water',   key: '2' },
  { id: 'harvest', icon: '🧺', name: 'Harvest', key: '3' },
  { id: 'compost', icon: '♻️', name: 'Compost', key: '4' },
  { id: 'spray',   icon: '💨', name: 'Spray',   key: '5' },
  { id: 'inspect', icon: '🔍', name: 'Inspect', key: '6' },
];

function bed(crop, age, moisture, fertility, pests = 0) {
  return { crop, age, moisture, fertility, pests, rested: 0 };
}

export function openingBeds() {
  return [
    bed('sunflower', 10, 62, 78), bed('tomato', 7, 71, 84), bed('corn', 4.5, 55, 66),
    bed('strawberry', 4.2, 68, 74), bed('melon', 6, 48, 70), bed('pepper', 7, 66, 80),
    bed('eggplant', 6.3, 58, 72, 1), bed('basil', 3, 74, 69), bed('carrot', 0.8, 82, 61),
    bed('pea', 2.6, 60, 77), bed('tomato', 1.4, 86, 83), bed('sunflower', 5, 44, 64),
    bed('strawberry', 6, 69, 88), bed('pepper', 3.4, 38, 71), bed('corn', 1.2, 79, 68),
    bed('garlic', 1.8, 57, 59), bed('pumpkin', 5.5, 63, 81, 1), bed('melon', 0.6, 88, 86),
    bed(null, 0, 42, 90), bed('carrot', 4, 64, 73), bed('basil', 1, 84, 76),
    bed(null, 0, 36, 94), bed('grape', 6.5, 52, 79), bed('potato', 4.2, 67, 65),
  ];
}

export function createState() {
  return {
    seasonIndex: 1, day: 14, year: 1,
    coins: 1284, level: 7, streak: 9, xp: 64,
    tool: 'water', selectedSeed: 'tomato', farmerBed: 1,
    message: 'Mira: Tomatoes are ripe — and rain is coming tomorrow!',
    beds: openingBeds(),
    seeds: { carrot: 6, pea: 4, strawberry: 5, tomato: 8, corn: 5, pepper: 4, eggplant: 3,
             sunflower: 4, basil: 9, melon: 2, pumpkin: 3, potato: 6, grape: 2, garlic: 5 },
    basket: {
      tomato: { count: 6, grade: 3 }, carrot: { count: 5, grade: 2 },
      strawberry: { count: 3, grade: 3 }, sunflower: { count: 2, grade: 2 },
      basil: { count: 4, grade: 1 },
    },
    orders: openingOrders(14),
    ordersServed: 3,
    upgrades: ['can', 'compost', 'lanterns'],
    jobs: openingJobProgress(),
    shopOpen: false,
    savedSnapshot: null,
  };
}

export function seasonOf(state) {
  return ['Spring', 'Summer', 'Autumn', 'Winter'][state.seasonIndex % 4];
}
