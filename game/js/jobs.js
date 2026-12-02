// Twelve jobs on the notice board: small promises that pull the season
// forward and pay a coin bonus the moment the last tick lands.
export const JOBS = [
  { id: 'water',    name: '💧 Water 40 beds',      goal: 40,  reward: 120 },
  { id: 'harvest',  name: '🧺 Harvest 30 crops',   goal: 30,  reward: 180 },
  { id: 'earn',     name: '🪙 Earn 900 coins',     goal: 900, reward: 150 },
  { id: 'deliver',  name: '📦 Deliver 6 orders',   goal: 6,   reward: 220 },
  { id: 'plant',    name: '🌱 Plant 50 seeds',     goal: 50,  reward: 140 },
  { id: 'compost',  name: '♻️ Compost 12 beds',    goal: 12,  reward: 100 },
  { id: 'spray',    name: '🐛 Clear 8 pest beds',  goal: 8,   reward: 110 },
  { id: 'gold',     name: '⭐ Grow 5 ★★★ crops',   goal: 5,   reward: 200 },
  { id: 'sell',     name: '🏪 Sell 25 produce',    goal: 25,  reward: 130 },
  { id: 'seasonal', name: '☀️ Plant 20 in-season', goal: 20,  reward: 160 },
  { id: 'days',     name: '📅 Reach Day 21',       goal: 21,  reward: 170 },
  { id: 'build',    name: '🔨 Own 5 upgrades',     goal: 5,   reward: 250 },
];

export function openingJobProgress() {
  return { water: 40, harvest: 23, earn: 640, deliver: 4, plant: 41, compost: 9,
           spray: 5, gold: 3, sell: 18, seasonal: 16, days: 14, build: 3 };
}

// Adds progress; returns the finished job when this tick completes it.
export function bumpJob(state, id, amount) {
  const job = JOBS.find((j) => j.id === id);
  if (!job) return null;
  const before = state.jobs[id] || 0;
  state.jobs[id] = Math.min(job.goal, before + amount);
  return before < job.goal && state.jobs[id] >= job.goal ? job : null;
}
