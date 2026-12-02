// Market orders: neighbours who pay over the odds for a named crop,
// a minimum grade and a deadline on the season calendar.
export const ORDER_BOOK = [
  { id: 'inn',     who: "Mabel's Inn",      crop: 'tomato',    qty: 6, minGrade: 2, pay: 560, dueIn: 2 },
  { id: 'fest',    who: 'Lantern Festival', crop: 'sunflower', qty: 4, minGrade: 2, pay: 620, dueIn: 7 },
  { id: 'market',  who: 'River Market',     crop: 'carrot',    qty: 8, minGrade: 1, pay: 340, dueIn: 3 },
  { id: 'bakery',  who: 'Hearth Bakery',    crop: 'strawberry', qty: 5, minGrade: 3, pay: 640, dueIn: 4 },
  { id: 'ferry',   who: 'Ferry Kitchen',    crop: 'corn',      qty: 7, minGrade: 2, pay: 590, dueIn: 5 },
  { id: 'cellar',  who: 'Old Cellar',       crop: 'grape',     qty: 3, minGrade: 2, pay: 780, dueIn: 9 },
  { id: 'school',  who: 'Village School',   crop: 'pea',       qty: 9, minGrade: 1, pay: 430, dueIn: 4 },
  { id: 'inn2',    who: "Mabel's Inn",      crop: 'eggplant',  qty: 4, minGrade: 2, pay: 610, dueIn: 6 },
];

export function openingOrders(today) {
  return ORDER_BOOK.slice(0, 3).map((o) => ({ ...o, dueDay: today + o.dueIn }));
}

// How much of an order the harvest basket can cover right now.
export function orderProgress(order, basket) {
  const held = basket[order.crop];
  const usable = held && held.grade >= order.minGrade ? held.count : 0;
  return { have: Math.min(usable, order.qty), need: order.qty, ready: usable >= order.qty };
}

export function nextOrder(servedCount, today) {
  const template = ORDER_BOOK[servedCount % ORDER_BOOK.length];
  return { ...template, id: template.id + '-' + servedCount, dueDay: today + template.dueIn };
}
