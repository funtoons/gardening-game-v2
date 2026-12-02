// In-memory save slots: snapshot the whole garden, restore it later.
// Nothing is written to cookies or storage, so the game stays offline-pure.
export function snapshotGarden(state) {
  const { savedSnapshot, ...rest } = state;
  state.savedSnapshot = JSON.parse(JSON.stringify(rest));
  return 'Garden saved on ' + 'Day ' + state.day + ' 💾';
}

export function restoreGarden(state) {
  if (!state.savedSnapshot) return 'No saved garden yet — press Save first.';
  const keep = state.savedSnapshot;
  Object.assign(state, JSON.parse(JSON.stringify(keep)));
  state.savedSnapshot = keep;
  return 'Garden restored to Day ' + state.day + '.';
}
