// Right-hand panels: market orders with Deliver buttons, the six
// upgrades, and the harvest basket with a star grade on every crop.
import { cropById, unitPrice } from './crops.js';
import { orderProgress } from './orders.js';
import { UPGRADES } from './upgrades.js';
import { starsText, gradeWord } from './grades.js';
import { basketValue } from './economy.js';
import { seasonOf } from './state.js';

export function renderOrders(state) {
  const cards = state.orders.map((order) => {
    const crop = cropById(order.crop);
    const prog = orderProgress(order, state.basket);
    const late = order.dueDay < state.day;
    return '<div class="order-card">' +
      '<span class="who">📦 ' + order.who + '</span>' +
      '<button class="deliver-btn" data-action="deliver" data-order="' + order.id + '"' +
        (prog.ready ? '' : ' disabled') + '>Deliver</button>' +
      '<span class="want">' + crop.icon + ' ' + order.qty + '× ' + crop.name + ' ' + starsText(order.minGrade) + '+ · ' + prog.have + '/' + prog.need + ' ready</span>' +
      '<span class="terms">pays ' + order.pay + 'c · due Day ' + order.dueDay + (late ? ' ⚠️ overdue' : '') + '</span>' +
      '</div>';
  }).join('');
  return '<h2>🏪 Market Orders <span class="sub">3 neighbours waiting</span></h2>' + cards;
}

export function renderUpgrades(state) {
  const cards = UPGRADES.map((u) => {
    const built = state.upgrades.includes(u.id);
    return '<div class="upgrade-card' + (built ? ' built' : '') + '">' +
      '<div class="u-name">' + u.icon + ' ' + u.name + '</div>' +
      '<div class="u-desc">' + u.desc + '</div>' +
      '<div class="u-foot">' + (built
        ? '<span class="built-tag">✓ BUILT</span>'
        : '<button class="buy-upgrade" data-action="buy-upgrade" data-upgrade="' + u.id + '">Build · ' + u.price + 'c</button>') +
      '</div></div>';
  }).join('');
  return '<h2>🔨 Upgrades <span class="sub">' + state.upgrades.length + ' of 6 built</span></h2>' +
    '<div class="upgrade-grid">' + cards + '</div>';
}

export function renderBasket(state) {
  const entries = Object.entries(state.basket);
  const rows = entries.length ? entries.map(([id, held]) => {
    const crop = cropById(id);
    const value = held.count * unitPrice(crop, seasonOf(state), held.grade);
    return '<div class="basket-row"><span>' + crop.icon + '</span>' +
      '<span>' + crop.name + ' ×' + held.count + '</span>' +
      '<span class="stars">' + starsText(held.grade) + ' ' + gradeWord(held.grade) + '</span>' +
      '<span class="value">' + value + 'c</span></div>';
  }).join('') : '<div class="basket-row"><span>🧺</span><span>Basket is empty</span><span></span><span></span></div>';
  return '<h2>🧺 Harvest Basket <button id="sell-basket" data-action="sell">Sell all · ' +
    basketValue(state) + 'c</button></h2>' + rows;
}
