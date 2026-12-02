// Top bar, the twelve-job notice board, the tool belt and the shop card.
import { JOBS } from './jobs.js';
import { TOOLS, seasonOf } from './state.js';
import { WEATHER, weatherForDay, tempForDay } from './weather.js';
import { CROPS } from './crops.js';
import { UPGRADES } from './upgrades.js';

export function renderTopbar(state) {
  const season = seasonOf(state);
  const today = WEATHER[weatherForDay(season, state.day)];
  const tomorrow = state.day < 28 ? WEATHER[weatherForDay(season, state.day + 1)] : WEATHER.sunny;
  return '<span class="title">🏮 Loam &amp; Lantern</span>' +
    '<span class="chip">' + today.icon + ' <b>' + season + ' · Day ' + state.day + '/28</b> · ' +
      today.label + ' ' + tempForDay(season, state.day) + '°</span>' +
    '<span class="chip">Tomorrow ' + tomorrow.icon + ' ' + tomorrow.label + '</span>' +
    '<span class="chip">🪙 <b>' + state.coins.toLocaleString('en-US') + '</b> coins</span>' +
    '<span class="chip">⭐ Lv ' + state.level + ' · 🔥 ' + state.streak + '-day streak</span>' +
    '<span class="spacer"></span>' +
    '<button id="end-day" data-action="end-day">End Day ▸ <small>(Space)</small></button>';
}

export function renderJobs(state) {
  const cards = JOBS.map((job) => {
    const prog = Math.min(state.jobs[job.id] || 0, job.goal);
    const done = prog >= job.goal;
    return '<div class="job-card' + (done ? ' done' : '') + '">' +
      '<div class="j-name">' + job.name + (done ? ' ✓' : '') + '</div>' +
      '<div class="j-bar"><div class="j-fill" style="width:' + Math.round((prog / job.goal) * 100) + '%"></div></div>' +
      '<div class="j-prog">' + prog + '/' + job.goal + ' · reward ' + job.reward + 'c</div></div>';
  }).join('');
  const doneCount = JOBS.filter((j) => (state.jobs[j.id] || 0) >= j.goal).length;
  return '<h2>📌 Jobs &amp; Quests <span class="sub">12 posted · ' + doneCount + ' done</span></h2>' +
    '<div class="jobs-grid">' + cards + '</div>';
}

export function renderTools(state) {
  const buttons = TOOLS.map((tool) =>
    '<button class="tool-btn' + (state.tool === tool.id ? ' selected' : '') +
    '" data-action="tool" data-tool="' + tool.id + '">' +
    '<span class="t-icon">' + tool.icon + '</span>' + tool.name +
    ' <span class="t-key">[' + tool.key + ']</span></button>').join('');
  return '<h2>🧰 Tools <span class="sub">click a bed to use</span></h2>' +
    '<div class="tools-grid">' + buttons + '</div>' +
    '<div class="tools-foot">' +
    '<button class="mini-btn" data-action="shop">🏪 Shop</button>' +
    '<button class="mini-btn" data-action="save">💾 Save</button>' +
    '<button class="mini-btn" data-action="load">↩ Load</button>' +
    '<span class="tools-hint">Q/E seed · Space end day</span></div>';
}

export function renderShop(state) {
  const deals = CROPS.filter((c) => ['melon', 'grape', 'sunflower', 'strawberry'].includes(c.id))
    .map((c) => '<div class="shop-item"><span>' + c.icon + ' <b>' + c.name + ' seed</b>' +
      '<span class="s-meta">ripe in ' + c.days + 'd · sells ' + c.sell + 'c · you hold ×' + (state.seeds[c.id] || 0) + '</span></span>' +
      '<button class="buy-seed" data-action="buy-seed" data-crop="' + c.id + '">Buy · ' + c.seed + 'c</button></div>').join('');
  const builds = UPGRADES.filter((u) => !state.upgrades.includes(u.id))
    .map((u) => '<div class="shop-item"><span>' + u.icon + ' <b>' + u.name + '</b>' +
      '<span class="s-meta">' + u.desc + '</span></span>' +
      '<button class="buy-upgrade" data-action="buy-upgrade" data-upgrade="' + u.id + '">Build · ' + u.price + 'c</button></div>').join('');
  return '<div class="shop-card"><h2>🏪 Village Shop <span style="float:right;font-size:15px">🪙 ' +
    state.coins.toLocaleString('en-US') + '</span></h2>' +
    '<p>Seeds for the long game and builds that bend the rules. Click outside to close.</p>' +
    '<div class="shop-grid">' + deals + builds + '</div></div>';
}
