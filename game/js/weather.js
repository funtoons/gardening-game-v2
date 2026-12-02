// Deterministic weather for the 28-day season calendar: the same season
// always forecasts the same skies, so planning around rain is a real choice.
export const WEATHER = {
  sunny:  { icon: '☀️', label: 'Sunny',  moisture: -14, growth: 1.15 },
  cloudy: { icon: '⛅', label: 'Cloudy', moisture: -8,  growth: 1.0 },
  rain:   { icon: '🌧️', label: 'Rain',   moisture: +34, growth: 1.05 },
  shower: { icon: '🌦️', label: 'Shower', moisture: +18, growth: 1.1 },
  windy:  { icon: '🌬️', label: 'Windy',  moisture: -18, growth: 0.95 },
  frost:  { icon: '❄️', label: 'Frost',  moisture: -4,  growth: 0.55 },
};

const SEASON_SKIES = {
  Spring: ['shower', 'sunny', 'cloudy', 'rain', 'sunny', 'shower', 'cloudy'],
  Summer: ['sunny', 'cloudy', 'sunny', 'shower', 'sunny', 'cloudy', 'rain', 'sunny', 'windy'],
  Autumn: ['cloudy', 'windy', 'rain', 'sunny', 'cloudy', 'shower', 'windy'],
  Winter: ['frost', 'cloudy', 'frost', 'windy', 'cloudy', 'frost', 'sunny'],
};

const SEASON_TEMP = { Spring: 17, Summer: 27, Autumn: 15, Winter: 3 };

// A tiny stable hash so a season's calendar never reshuffles between loads.
export function dayHash(season, day) {
  let h = 2166136261;
  const text = season + ':' + day;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

export function weatherForDay(season, day) {
  // Day 14 of Summer is the cover morning: bright sun, rain tomorrow.
  if (season === 'Summer' && day === 14) return 'sunny';
  if (season === 'Summer' && day === 15) return 'rain';
  const skies = SEASON_SKIES[season] || SEASON_SKIES.Summer;
  return skies[Math.floor(dayHash(season, day) * skies.length) % skies.length];
}

export function tempForDay(season, day) {
  const base = SEASON_TEMP[season] ?? 20;
  return base + Math.round((dayHash(season + 't', day) - 0.5) * 6);
}

export function festivalOn(day) {
  if (day === 7) return 'Sprout Fair';
  if (day === 21) return 'Lantern Festival';
  if (day === 28) return 'Harvest Feast';
  return null;
}
