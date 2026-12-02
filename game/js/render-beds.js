// Drawing the 24 beds: a plant you can recognise at every stage —
// seed dots, two-leaf sprout, leafy growth, blossom, then ripe fruit.
import { cropById } from './crops.js';
import { stageOf, STAGE_LABEL } from './beds.js';

function leaves(crop, scale, count) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const y = 52 - i * 7 * scale;
    const len = (17 - i * 1.6) * scale;
    const tipX = 40 + side * len;
    const tipY = y - 13 * scale;
    out += '<path d="M40 ' + y + ' Q ' + (40 + side * len * 0.55) + ' ' + (y - 13 * scale) + ' ' +
      tipX + ' ' + tipY + ' Q ' + (40 + side * len * 0.7) + ' ' + (y - 1) + ' 40 ' + y + 'Z" fill="' +
      crop.leaf + '" stroke="rgba(0,0,0,.18)"/>' +
      '<ellipse cx="' + (40 + side * 9 * scale) + '" cy="' + (y - 4 * scale) + '" rx="' + 8 * scale +
      '" ry="' + 4.6 * scale + '" fill="' + crop.leaf + '" opacity=".82" transform="rotate(' +
      (side * -32) + ' ' + (40 + side * 9 * scale) + ' ' + (y - 4 * scale) + ')"/>';
  }
  return out;
}

const SHORT_NAME = { 'Sweet Corn': 'Corn', 'Lantern Melon': 'Melon', 'Sweet Pea': 'Pea' };
const SHORT_STAGE = { empty: 'rich soil', seed: 'seeded', sprout: 'sprout', growing: 'grow', flowering: 'flower', ripe: 'ripe' };

function fruit(crop, x, y, r) {
  const c = crop.color;
  if (crop.id === 'sunflower') {
    let petals = '';
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      petals += '<ellipse cx="' + (x + Math.cos(a) * r) + '" cy="' + (y + Math.sin(a) * r) +
        '" rx="' + r * 0.62 + '" ry="' + r * 0.34 + '" fill="#ffb300" transform="rotate(' +
        (a * 180 / Math.PI) + ' ' + (x + Math.cos(a) * r) + ' ' + (y + Math.sin(a) * r) + ')"/>';
    }
    return petals + '<circle cx="' + x + '" cy="' + y + '" r="' + r * 0.72 + '" fill="#6b4423"/>';
  }
  if (crop.id === 'corn') {
    return '<rect x="' + (x - r * 0.55) + '" y="' + (y - r * 1.5) + '" width="' + r * 1.1 + '" height="' + r * 3 +
      '" rx="' + r * 0.55 + '" fill="' + c + '" stroke="#d9a400"/>' +
      '<path d="M' + (x - r) + ' ' + (y + r) + ' Q ' + x + ' ' + (y - r) + ' ' + (x + r) + ' ' + (y + r) +
      '" stroke="' + crop.leaf + '" stroke-width="3" fill="none"/>';
  }
  if (crop.id === 'grape') {
    let grapes = '';
    [[0, -6], [-6, 0], [6, 0], [-3, 7], [3, 7], [0, 13]].forEach(([dx, dy]) => {
      grapes += '<circle cx="' + (x + dx) + '" cy="' + (y + dy) + '" r="5" fill="' + c + '" stroke="#5e2a7a"/>';
    });
    return grapes;
  }
  if (crop.shape === 'root') {
    return '<path d="M' + (x - r) + ' ' + y + ' L' + (x + r) + ' ' + y + ' L' + x + ' ' + (y + r * 2.1) +
      'Z" fill="' + c + '" stroke="rgba(0,0,0,.25)"/>';
  }
  if (crop.id === 'pumpkin' || crop.id === 'melon') {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r * 1.5 + '" ry="' + r * 1.1 + '" fill="' + c +
      '" stroke="rgba(0,0,0,.25)"/><path d="M' + x + ' ' + (y - r * 1.1) + ' Q ' + (x - r * 0.7) + ' ' + y + ' ' + x +
      ' ' + (y + r * 1.1) + ' M' + x + ' ' + (y - r * 1.1) + ' Q ' + (x + r * 0.7) + ' ' + y + ' ' + x + ' ' +
      (y + r * 1.1) + '" stroke="rgba(0,0,0,.22)" fill="none"/>';
  }
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="rgba(0,0,0,.25)"/>' +
    '<circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + r * 0.28 + '" fill="rgba(255,255,255,.55)"/>';
}

export function plantSvg(bed) {
  const stage = stageOf(bed);
  if (stage === 'empty') {
    return '<svg viewBox="0 0 80 58"><ellipse cx="40" cy="50" rx="26" ry="6" fill="rgba(0,0,0,.25)"/>' +
      '<text x="40" y="34" text-anchor="middle" font-size="15">🪱</text></svg>';
  }
  const crop = cropById(bed.crop);
  let body = '';
  if (stage === 'seed') {
    body = '<ellipse cx="40" cy="50" rx="24" ry="6" fill="rgba(0,0,0,.3)"/>' +
      '<circle cx="28" cy="48" r="3" fill="#f2d38a"/><circle cx="40" cy="46" r="3.4" fill="#f2d38a"/>' +
      '<circle cx="52" cy="48" r="3" fill="#f2d38a"/><path d="M40 46 Q40 38 34 35 M40 46 Q41 37 47 34" stroke="' +
      crop.leaf + '" stroke-width="2.4" fill="none"/>';
  } else if (stage === 'sprout') {
    body = '<path d="M40 54 Q40 40 40 32" stroke="' + crop.leaf + '" stroke-width="3" fill="none"/>' + leaves(crop, 0.75, 2);
  } else if (stage === 'growing') {
    body = '<path d="M40 56 Q39 34 40 18" stroke="' + crop.leaf + '" stroke-width="3.6" fill="none"/>' + leaves(crop, 1, 5);
  } else if (stage === 'flowering') {
    body = '<path d="M40 56 Q39 32 40 14" stroke="' + crop.leaf + '" stroke-width="3.6" fill="none"/>' + leaves(crop, 1, 5);
    [[27, 20], [53, 16], [40, 9]].forEach(([x, y]) => {
      body += '<g fill="#fff7fb" stroke="#e58bb1"><circle cx="' + x + '" cy="' + (y - 4) + '" r="4"/><circle cx="' +
        (x - 4) + '" cy="' + y + '" r="4"/><circle cx="' + (x + 4) + '" cy="' + y + '" r="4"/></g>' +
        '<circle cx="' + x + '" cy="' + y + '" r="3" fill="#ffd54f"/>';
    });
  } else {
    body = '<path d="M40 56 Q39 32 40 16" stroke="' + crop.leaf + '" stroke-width="3.8" fill="none"/>' + leaves(crop, 1, 4);
    if (crop.id === 'sunflower') body += fruit(crop, 40, 15, 11);
    else if (crop.id === 'corn') body += fruit(crop, 40, 24, 7);
    else if (crop.shape === 'root') body += fruit(crop, 30, 44, 6) + fruit(crop, 50, 44, 6);
    else if (crop.id === 'pumpkin' || crop.id === 'melon') body += fruit(crop, 40, 44, 11);
    else if (crop.id === 'grape') body += fruit(crop, 30, 26, 6) + fruit(crop, 52, 30, 6);
    else body += fruit(crop, 27, 30, 7) + fruit(crop, 53, 24, 7) + fruit(crop, 40, 40, 6);
  }
  return '<svg viewBox="0 0 80 58">' + body + '</svg>';
}

export function renderBeds(state) {
  return state.beds.map((bed, i) => {
    const stage = stageOf(bed);
    const crop = bed.crop ? cropById(bed.crop) : null;
    const name = crop ? (SHORT_NAME[crop.name] || crop.name) : 'Empty';
    return '<div class="bed' + (stage === 'ripe' ? ' ripe' : '') + (bed.moisture < 30 ? ' dry' : '') +
      '" data-action="bed" data-bed="' + i + '" title="Bed ' + (i + 1) + '">' +
      (stage === 'ripe' ? '<span class="ripe-badge">RIPE</span>' : '') +
      (bed.pests ? '<span class="pest-badge" title="Aphids!">🐛</span>' : '') +
      '<div class="plant">' + plantSvg(bed) + '</div>' +
      '<div class="bed-label"><span>' + name + '</span><span class="stage">' + SHORT_STAGE[stage] + '</span></div>' +
      '<div class="meters">' +
      '<span class="meter">💧<span class="track"><span class="fill water" style="width:' + bed.moisture + '%"></span></span>' + bed.moisture + '</span>' +
      '<span class="meter">✦<span class="track"><span class="fill fert" style="width:' + bed.fertility + '%"></span></span>' + bed.fertility + '</span>' +
      '</div></div>';
  }).join('');
}
