// The seed pouch: all fourteen crops with price, days to ripe,
// season love and how many seeds are in hand. Click to select, + to buy.
import { CROPS, isInSeason } from './crops.js';
import { seasonOf } from './state.js';

export function renderSeedPouch(state) {
  const season = seasonOf(state);
  const rows = CROPS.map((crop) => {
    const owned = state.seeds[crop.id] || 0;
    const star = isInSeason(crop, season) ? ' <span class="in-season">★</span>' : '';
    return '<div class="seed-row' + (state.selectedSeed === crop.id ? ' selected' : '') +
      '" data-action="seed" data-crop="' + crop.id + '">' +
      '<span class="icon">' + crop.icon + '</span>' +
      '<span><span class="name">' + crop.name + '</span>' + star +
      '<br><span class="meta">' + crop.days + 'd ripe · ' + crop.sell + 'c · ' + crop.season.slice(0, 3) + '</span></span>' +
      '<span class="owned' + (owned ? '' : ' zero') + '">×' + owned + '</span>' +
      '<button class="buy-seed" data-action="buy-seed" data-crop="' + crop.id + '" title="Buy one seed">+' + crop.seed + 'c</button>' +
      '</div>';
  }).join('');
  return '<h2>🌰 Seed Pouch <span class="sub">14 crops · ★ +25%</span></h2>' + rows +
    '<div class="tools-hint" style="margin-top:5px">★ = in-season this ' + season +
    ' · click seed, then an empty bed · Q/E cycles</div>';
}
