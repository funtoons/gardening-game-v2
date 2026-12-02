// Loam & Lantern: tend 24 beds through 28-day seasons, water with the
// copper can, fill market orders before their deadlines, and let the
// calendar's weather decide what you plant next.
import { createState, seasonOf } from './state.js';
import { applyPreset } from './presets.js';
import { applyToolToBed } from './beds.js';
import { buySeed, sellBasket, deliverOrder, buyUpgrade } from './economy.js';
import { endDay } from './day-cycle.js';
import { snapshotGarden, restoreGarden } from './save.js';
import { playSound } from './audio.js';
import { bindInput } from './input.js';
import { renderTopbar, renderJobs, renderTools, renderShop } from './render-board.js';
import { renderSeedPouch } from './render-seeds.js';
import { renderScene } from './render-farmer.js';
import { renderBeds } from './render-beds.js';
import { renderOrders, renderUpgrades, renderBasket } from './render-panels.js';
import { renderCalendar } from './render-calendar.js';

const params = new URLSearchParams(location.search);
const state = applyPreset(createState(), params.get('shot') || 'cover');

const els = {
  topbar: document.getElementById('topbar'),
  seeds: document.getElementById('seed-panel'),
  scene: document.getElementById('scene'),
  beds: document.getElementById('beds'),
  orders: document.getElementById('orders-panel'),
  upgrades: document.getElementById('upgrades-panel'),
  basket: document.getElementById('basket-panel'),
  calendar: document.getElementById('calendar-panel'),
  jobs: document.getElementById('jobs-panel'),
  tools: document.getElementById('tools-panel'),
  shop: document.getElementById('shop-modal'),
  toast: document.getElementById('toast'),
};

let toastTimer = 0;
function say(message, sound) {
  if (message) state.message = message;
  if (sound) playSound(sound);
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

export function renderAll() {
  document.body.dataset.season = seasonOf(state);
  els.topbar.innerHTML = renderTopbar(state);
  els.seeds.innerHTML = renderSeedPouch(state);
  els.scene.innerHTML = renderScene(state);
  els.beds.innerHTML = renderBeds(state);
  els.orders.innerHTML = renderOrders(state);
  els.upgrades.innerHTML = renderUpgrades(state);
  els.basket.innerHTML = renderBasket(state);
  els.calendar.innerHTML = renderCalendar(state);
  els.jobs.innerHTML = renderJobs(state);
  els.tools.innerHTML = renderTools(state);
  els.shop.hidden = !state.shopOpen;
  els.shop.innerHTML = state.shopOpen ? renderShop(state) : '';
}

const SOUND_FOR = { plant: 'plant', water: 'water', harvest: 'harvest', compost: 'compost',
                    spray: 'spray', inspect: 'inspect' };

function act(action, data = {}) {
  let message = '';
  let sound = 'inspect';
  if (action === 'bed') {
    message = applyToolToBed(state, Number(data.bed));
    sound = SOUND_FOR[state.tool] || 'inspect';
  } else if (action === 'tool') {
    state.tool = data.tool;
    message = 'Tool in hand: ' + data.tool + '. Click a bed.';
  } else if (action === 'seed') {
    state.selectedSeed = data.crop;
    state.tool = 'plant';
    message = 'Seed selected — click an empty bed to plant.';
    sound = 'plant';
  } else if (action === 'buy-seed') {
    message = buySeed(state, data.crop); sound = 'coin';
  } else if (action === 'sell') {
    message = sellBasket(state); sound = 'coin';
  } else if (action === 'deliver') {
    message = deliverOrder(state, data.order); sound = 'coin';
  } else if (action === 'buy-upgrade') {
    message = buyUpgrade(state, data.upgrade); sound = 'coin';
  } else if (action === 'end-day') {
    message = endDay(state); sound = 'day';
  } else if (action === 'shop') {
    state.shopOpen = true; message = 'The village shop is open.';
  } else if (action === 'close-shop') {
    state.shopOpen = false;
  } else if (action === 'save') {
    message = snapshotGarden(state);
  } else if (action === 'load') {
    message = restoreGarden(state);
  }
  renderAll();
  if (message) say(message, sound);
}

bindInput(document.getElementById('app'), state, act);
renderAll();
