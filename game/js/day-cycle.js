// Ending the day: weather lands on the soil, crops grow toward ripe,
// moisture and fertility carry over, orders age, seasons turn.
import { cropById } from './crops.js';
import { WEATHER, weatherForDay, festivalOn } from './weather.js';
import { rollPests } from './pests.js';
import { bumpJob } from './jobs.js';
import { seasonOf } from './state.js';

export function endDay(state, random = Math.random) {
  const season = seasonOf(state);
  const sky = WEATHER[weatherForDay(season, state.day)];
  let ripened = 0;

  for (const bed of state.beds) {
    let drift = sky.moisture;
    if (drift < 0 && state.upgrades.includes('drip')) drift = Math.round(drift * 0.6);
    bed.moisture = Math.max(0, Math.min(100, bed.moisture + drift));
    if (!bed.crop) continue;
    const crop = cropById(bed.crop);
    let speed = sky.growth;
    if (bed.moisture < 22) speed *= 0.45;          // thirsty beds stall
    if (bed.moisture > 92) speed *= 0.8;           // sodden beds sulk
    if (bed.pests) speed *= 0.6;                   // aphids steal growth
    if (bed.rested) { speed *= 0.7; bed.rested = 0; }
    if (sky.label === 'Frost' && state.upgrades.includes('coldframe')) speed = Math.max(speed, 0.9);
    const wasRipe = bed.age >= crop.days;
    bed.age = Math.min(crop.days, bed.age + speed);
    bed.fertility = Math.max(10, bed.fertility - 2);
    if (!wasRipe && bed.age >= crop.days) ripened++;
  }

  const struck = rollPests(state, random);
  state.day++;
  state.streak++;
  state.xp += 12;
  if (state.xp >= 100) { state.xp -= 100; state.level++; }
  bumpJob(state, 'days', 1);

  let seasonNote = '';
  if (state.day > 28) {
    state.day = 1;
    state.seasonIndex = (state.seasonIndex + 1) % 4;
    if (state.seasonIndex === 0) state.year++;
    seasonNote = ' A new season begins: ' + seasonOf(state) + '!';
    for (const order of state.orders) order.dueDay = Math.min(28, order.dueDay);
  }
  const late = state.orders.filter((o) => o.dueDay < state.day).length;
  const fest = festivalOn(state.day);
  return season + ' Day ' + state.day + ' — ' + sky.icon + ' ' + sky.label + ' yesterday.' +
    (ripened ? ' ' + ripened + ' bed(s) ripened!' : '') +
    (struck ? ' 🐛 Aphids moved into ' + struck + ' bed(s).' : '') +
    (late ? ' ⚠️ ' + late + ' order(s) overdue!' : '') +
    (fest ? ' ★ ' + fest + ' today!' : '') + seasonNote;
}
