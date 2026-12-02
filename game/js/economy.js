// Coins in, coins out: seed pouch, basket sales, order deliveries, upgrades.
import { cropById, unitPrice } from './crops.js';
import { orderProgress, nextOrder } from './orders.js';
import { upgradeById } from './upgrades.js';
import { bumpJob } from './jobs.js';
import { seasonOf } from './state.js';

export function basketValue(state) {
  let total = 0;
  for (const [id, held] of Object.entries(state.basket)) {
    total += held.count * unitPrice(cropById(id), seasonOf(state), held.grade);
  }
  return total;
}

export function basketCount(state) {
  return Object.values(state.basket).reduce((n, h) => n + h.count, 0);
}

export function buySeed(state, cropId) {
  const crop = cropById(cropId);
  if (state.coins < crop.seed) return 'Not enough coins for ' + crop.name + ' seed.';
  state.coins -= crop.seed;
  state.seeds[cropId] = (state.seeds[cropId] || 0) + 1;
  state.selectedSeed = cropId;
  return 'Bought 1 ' + crop.name + ' seed for ' + crop.seed + 'c.';
}

export function sellBasket(state) {
  const value = basketValue(state);
  const count = basketCount(state);
  if (!count) return 'The basket is empty — harvest something ripe first.';
  state.coins += value;
  state.basket = {};
  let note = '';
  const earned = bumpJob(state, 'earn', value);
  const sold = bumpJob(state, 'sell', count);
  if (earned) { state.coins += earned.reward; note += ' Job done +' + earned.reward + 'c!'; }
  if (sold) { state.coins += sold.reward; note += ' Job done +' + sold.reward + 'c!'; }
  return 'Sold ' + count + ' produce for ' + value + 'c 🪙' + note;
}

export function deliverOrder(state, orderId) {
  const at = state.orders.findIndex((o) => o.id === orderId);
  if (at < 0) return '';
  const order = state.orders[at];
  if (!orderProgress(order, state.basket).ready) {
    return order.who + ' needs ' + order.qty + ' ' + cropById(order.crop).name + ' first.';
  }
  state.basket[order.crop].count -= order.qty;
  if (state.basket[order.crop].count <= 0) delete state.basket[order.crop];
  let pay = order.pay;
  if (state.upgrades.includes('lanterns') && order.who.includes('Festival')) pay = Math.round(pay * 1.15);
  state.coins += pay;
  state.ordersServed++;
  state.orders[at] = nextOrder(state.ordersServed, state.day);
  let note = '';
  const done = bumpJob(state, 'deliver', 1);
  if (done) { state.coins += done.reward; note = ' Job done +' + done.reward + 'c!'; }
  return 'Delivered to ' + order.who + ' for ' + pay + 'c 📦' + note;
}

export function buyUpgrade(state, upgradeId) {
  const upgrade = upgradeById(upgradeId);
  if (state.upgrades.includes(upgradeId)) return upgrade.name + ' is already built.';
  if (state.coins < upgrade.price) return upgrade.name + ' needs ' + upgrade.price + 'c — keep selling!';
  state.coins -= upgrade.price;
  state.upgrades.push(upgradeId);
  let note = '';
  const done = bumpJob(state, 'build', 1);
  if (done) { state.coins += done.reward; note = ' Job done +' + done.reward + 'c!'; }
  return 'Built ' + upgrade.icon + ' ' + upgrade.name + '!' + note;
}
