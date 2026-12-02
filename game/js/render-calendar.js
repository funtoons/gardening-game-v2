// The season calendar on screen: all 28 days, each with its weather,
// today ringed, festival days starred — plan watering around the rain.
import { WEATHER, weatherForDay, tempForDay, festivalOn } from './weather.js';
import { seasonOf } from './state.js';

export function renderCalendar(state) {
  const season = seasonOf(state);
  let cells = '';
  for (let day = 1; day <= 28; day++) {
    const sky = WEATHER[weatherForDay(season, day)];
    const fest = festivalOn(day);
    cells += '<div class="cal-day' + (day < state.day ? ' past' : '') + (day === state.day ? ' today' : '') +
      '" title="Day ' + day + ': ' + sky.label + (fest ? ' · ' + fest : '') + '">' +
      (day === state.day ? '<span class="d-today">TODAY</span>' : '') +
      '<span class="d-num">' + day + '</span>' +
      '<span class="d-icon">' + sky.icon + '</span>' +
      '<span class="d-temp">' + tempForDay(season, day) + '°</span>' +
      (fest ? '<span class="d-fest">★</span>' : '') +
      '</div>';
  }
  const tomorrow = state.day < 28 ? WEATHER[weatherForDay(season, state.day + 1)] : null;
  return '<h2>📅 ' + season + ' Calendar <span class="sub">28 days · Day ' + state.day + ' of 28</span></h2>' +
    '<div class="calendar-grid">' + cells + '</div>' +
    '<div class="calendar-legend"><span>★ Day 7 Sprout Fair</span><span>★ Day 21 Lantern Festival</span>' +
    '<span>★ Day 28 Harvest Feast</span>' +
    (tomorrow ? '<span>Tomorrow: ' + tomorrow.icon + ' ' + tomorrow.label + '</span>' : '') + '</div>';
}
