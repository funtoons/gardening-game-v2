// Mouse and keyboard: click beds and buttons, 1-6 pick a tool,
// Q/E cycle the seed pouch, Space ends the day, Esc closes the shop.
import { CROPS } from './crops.js';
import { TOOLS } from './state.js';

export function bindInput(root, state, act) {
  root.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action]');
    if (!el) {
      if (event.target.id === 'shop-modal') act('close-shop');
      return;
    }
    act(el.dataset.action, el.dataset);
  });

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
      event.preventDefault();
      act('end-day');
      return;
    }
    if (event.key === 'Escape') { act('close-shop'); return; }
    const tool = TOOLS.find((t) => t.key === event.key);
    if (tool) { act('tool', { tool: tool.id }); return; }
    if (event.key === 'q' || event.key === 'e' || event.key === 'Q' || event.key === 'E') {
      const at = CROPS.findIndex((c) => c.id === state.selectedSeed);
      const step = event.key.toLowerCase() === 'e' ? 1 : -1;
      const next = CROPS[(at + step + CROPS.length) % CROPS.length];
      act('seed', { crop: next.id });
    }
    if (event.key >= '7' && event.key <= '9') {
      act('seed', { crop: CROPS[Number(event.key) - 1].id });
    }
  });
}
