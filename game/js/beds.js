// Working a bed: what each of the six tools does when it lands on soil.
import { cropById, isInSeason } from './crops.js';
import { gradeStars, starsText } from './grades.js';
import { sprayBed } from './pests.js';
import { bumpJob } from './jobs.js';
import { seasonOf } from './state.js';

export function stageOf(bed) {
  if (!bed.crop) return 'empty';
  const crop = cropById(bed.crop);
  const t = bed.age / crop.days;
  if (t >= 1) return 'ripe';
  if (t >= 0.68) return 'flowering';
  if (t >= 0.38) return 'growing';
  if (t >= 0.14) return 'sprout';
  return 'seed';
}

export const STAGE_LABEL = {
  empty: 'rich soil', seed: 'seeded', sprout: 'sprouting',
  growing: 'growing', flowering: 'flowering', ripe: 'RIPE!',
};

function jobNote(state, id, amount) {
  const done = bumpJob(state, id, amount);
  if (done) {
    state.coins += done.reward;
    return ' Job done +' + done.reward + 'c!';
  }
  return '';
}

// Applies the held tool to bed i; returns the line Mira says about it.
export function applyToolToBed(state, i) {
  const bed = state.beds[i];
  state.farmerBed = i;
  const crop = bed.crop ? cropById(bed.crop) : null;

  if (state.tool === 'inspect') {
    if (!crop) return 'Bed ' + (i + 1) + ': empty, fertility ' + bed.fertility + ' — ready to plant.';
    const left = Math.max(0, Math.ceil(crop.days - bed.age));
    return 'Bed ' + (i + 1) + ': ' + crop.name + ' ' + STAGE_LABEL[stageOf(bed)] +
      ', moisture ' + bed.moisture + ', fertility ' + bed.fertility +
      (left ? ', ripe in ~' + left + 'd.' : ' — pick it!');
  }
  if (state.tool === 'plant') {
    if (crop) return 'That bed already grows ' + crop.name + '.';
    const seed = cropById(state.selectedSeed);
    if (!state.seeds[seed.id]) return 'No ' + seed.name + ' seeds left — buy more in the pouch.';
    state.seeds[seed.id]--;
    bed.crop = seed.id; bed.age = 0.1; bed.pests = 0;
    let note = jobNote(state, 'plant', 1);
    if (isInSeason(seed, seasonOf(state))) note += jobNote(state, 'seasonal', 1);
    return 'Planted ' + seed.name + ' — ripe in ' + seed.days + ' days.' + note;
  }
  if (state.tool === 'water') {
    const soak = state.upgrades.includes('can') ? 46 : 28;
    bed.moisture = Math.min(100, bed.moisture + soak);
    return 'Watered bed ' + (i + 1) + ' 💧 moisture ' + bed.moisture + '.' + jobNote(state, 'water', 1);
  }
  if (state.tool === 'compost') {
    const boost = state.upgrades.includes('compost') ? 30 : 18;
    bed.fertility = Math.min(100, bed.fertility + boost);
    return 'Composted bed ' + (i + 1) + ' — fertility ' + bed.fertility + '.' + jobNote(state, 'compost', 1);
  }
  if (state.tool === 'spray') {
    if (!bed.pests) return 'No pests on bed ' + (i + 1) + ' — save the spray.';
    sprayBed(bed);
    return 'Aphids cleared from the ' + crop.name + '!' + jobNote(state, 'spray', 1);
  }
  if (state.tool === 'harvest') {
    if (!crop) return 'Nothing to harvest on an empty bed.';
    if (stageOf(bed) !== 'ripe') return crop.name + ' is still ' + STAGE_LABEL[stageOf(bed)] + ' — not yet.';
    const stars = gradeStars(bed, state);
    const held = state.basket[crop.id] || { count: 0, grade: stars };
    held.count++;
    held.grade = Math.max(held.grade, stars);
    state.basket[crop.id] = held;
    bed.crop = null; bed.age = 0; bed.pests = 0;
    bed.fertility = Math.max(18, bed.fertility - 16);
    let note = jobNote(state, 'harvest', 1);
    if (stars === 3) note += jobNote(state, 'gold', 1);
    return 'Harvested ' + crop.icon + ' ' + crop.name + ' ' + starsText(stars) + ' into the basket!' + note;
  }
  return '';
}
