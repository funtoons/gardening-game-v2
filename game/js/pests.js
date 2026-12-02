// Pests: aphids drift in on still, over-fed beds. Spray clears them,
// but a sprayed bed rests a day before it grows at full speed again.
export function pestRisk(bed) {
  if (!bed.crop) return 0;
  let risk = 0.04;
  if (bed.fertility > 82) risk += 0.1;
  if (bed.moisture < 25) risk += 0.08;
  return risk;
}

export function rollPests(state, random) {
  let struck = 0;
  for (const bed of state.beds) {
    if (bed.crop && bed.pests === 0 && random() < pestRisk(bed)) {
      bed.pests = 1;
      struck++;
    }
  }
  return struck;
}

export function sprayBed(bed) {
  const had = bed.pests;
  bed.pests = 0;
  bed.rested = 1;
  return had;
}
