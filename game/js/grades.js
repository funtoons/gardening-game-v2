// Harvest grades: soil care you can see. Moisture and fertility at the
// moment of picking, minus pest damage, decide the stars in the basket.
export function gradeStars(bed, state) {
  let score = bed.moisture * 0.45 + bed.fertility * 0.55 - bed.pests * 16;
  if (state && state.upgrades.includes('bees')) score += 9;
  if (score >= 72) return 3;
  if (score >= 50) return 2;
  return 1;
}

export function starsText(stars) {
  return '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
}

export function gradeWord(stars) {
  return ['', 'Plain', 'Fine', 'Prize'][stars] || 'Plain';
}
