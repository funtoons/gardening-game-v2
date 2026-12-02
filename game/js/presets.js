// Screenshot mornings (?shot=...): the same game, later in its story —
// an autumn garden, a harvest day, and the village shop open.
import { cropById } from './crops.js';

function ripen(state, indexes) {
  for (const i of indexes) {
    const bed = state.beds[i];
    if (bed.crop) bed.age = cropById(bed.crop).days;
  }
}

export function applyPreset(state, shot) {
  if (shot === 'autumn') {
    state.seasonIndex = 2;
    state.day = 9;
    state.tool = 'harvest';
    state.selectedSeed = 'pumpkin';
    state.message = 'Mira: Pumpkins and grapes love the autumn chill.';
    const swaps = { 0: 'pumpkin', 1: 'grape', 3: 'potato', 5: 'pumpkin', 12: 'grape', 19: 'potato' };
    for (const [i, crop] of Object.entries(swaps)) {
      state.beds[i].crop = crop;
      state.beds[i].age = cropById(crop).days * 0.92;
    }
    ripen(state, [0, 12, 19]);
    state.basket = { pumpkin: { count: 3, grade: 3 }, grape: { count: 2, grade: 2 },
                     potato: { count: 7, grade: 2 }, carrot: { count: 4, grade: 1 } };
    state.jobs.days = 9;
  } else if (shot === 'harvest') {
    state.day = 17;
    state.tool = 'harvest';
    state.coins = 1965;
    state.message = 'Mira: Harvest morning — six beds ripe at once!';
    ripen(state, [0, 1, 5, 7, 12, 19]);
    state.basket = { tomato: { count: 8, grade: 3 }, sunflower: { count: 4, grade: 3 },
                     strawberry: { count: 6, grade: 3 }, carrot: { count: 8, grade: 2 },
                     corn: { count: 5, grade: 2 } };
    state.jobs.harvest = 29;
    state.jobs.gold = 5;
  } else if (shot === 'shop') {
    state.shopOpen = true;
    state.coins = 1740;
    state.message = 'Mira: Saving for drip lines before the dry spell.';
  }
  return state;
}
