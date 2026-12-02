// The scene strip: Mira the keeper, watering can in hand, under lantern
// strings — with her latest word in a speech bubble beside her.
import { TOOLS, seasonOf } from './state.js';
import { WEATHER, weatherForDay } from './weather.js';

const SKIES = {
  Spring: ['#bfe8c8', '#eafbe9'], Summer: ['#8fd3f4', '#fef3c7'],
  Autumn: ['#f6c177', '#fde8d7'], Winter: ['#b8cfe8', '#eef4fb'],
};

function lanternString(y, sag) {
  let out = '<path d="M0 ' + y + ' Q 324 ' + (y + sag) + ' 648 ' + y + '" stroke="#6b4423" stroke-width="1.6" fill="none"/>';
  const colors = ['#ffb347', '#ff8a65', '#ffd54f', '#f48fb1'];
  for (let i = 0; i < 9; i++) {
    const x = 36 + i * 72;
    const ly = y + sag * Math.sin((x / 648) * Math.PI) * 0.92 + 8;
    out += '<line x1="' + x + '" y1="' + (ly - 8) + '" x2="' + x + '" y2="' + ly + '" stroke="#6b4423"/>' +
      '<ellipse cx="' + x + '" cy="' + (ly + 6) + '" rx="7" ry="8" fill="' + colors[i % 4] + '" stroke="#9a5600" stroke-width="1"/>' +
      '<circle cx="' + x + '" cy="' + (ly + 6) + '" r="3" fill="#fff3c4"/>';
  }
  return out;
}

function farmerFigure(x) {
  // Mira in profile-ish three-quarter view, can tilted, droplets falling.
  return '<g transform="translate(' + x + ' -2) scale(1.14)">' +
    '<ellipse cx="34" cy="90" rx="30" ry="5" fill="rgba(0,0,0,.18)"/>' +
    '<path d="M22 88 L26 58 L40 58 L44 88 L36 88 L33 68 L30 88 Z" fill="#3e5f8a"/>' +          // trousers
    '<path d="M20 60 Q20 38 33 36 Q46 38 46 60 Z" fill="#c8543c"/>' +                            // shirt
    '<path d="M24 60 L24 46 L42 46 L42 60 Z" fill="#4a7c59"/>' +                                  // apron
    '<circle cx="33" cy="27" r="11" fill="#f2c49b"/>' +                                           // head
    '<path d="M22 27 Q20 12 33 12 Q46 12 44 27 Q40 18 33 18 Q26 18 22 27Z" fill="#5d3a1a"/>' + // hair
    '<ellipse cx="33" cy="15" rx="17" ry="4.5" fill="#e9c46a" stroke="#b98a2e"/>' +              // straw hat
    '<path d="M24 14 Q33 4 42 14Z" fill="#f2d38a" stroke="#b98a2e"/>' +
    '<circle cx="37" cy="27" r="1.6" fill="#332211"/><path d="M36 32 Q39 34 42 32" stroke="#a85b3a" fill="none" stroke-width="1.6"/>' +
    '<path d="M44 44 Q58 48 62 56" stroke="#f2c49b" stroke-width="7" fill="none" stroke-linecap="round"/>' + // arm to can
    '<path d="M22 44 Q14 54 16 62" stroke="#f2c49b" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<g transform="translate(60 52) rotate(18)">' +                                               // watering can
      '<path d="M0 4 L22 4 L19 22 L3 22Z" fill="#2e8b8b" stroke="#1c5f5f" stroke-width="1.6"/>' +
      '<path d="M22 8 L38 0 L40 6 L23 14Z" fill="#2e8b8b" stroke="#1c5f5f" stroke-width="1.4"/>' +
      '<ellipse cx="40" cy="3" rx="4" ry="6" fill="#57b8b8" stroke="#1c5f5f" transform="rotate(35 40 3)"/>' +
      '<path d="M2 6 Q-8 12 2 20" stroke="#1c5f5f" stroke-width="3" fill="none"/>' +
      '<rect x="6" y="0" width="10" height="5" rx="2" fill="#57b8b8" stroke="#1c5f5f"/>' +
    '</g>' +
    '<g fill="#4fc3f7"><circle cx="106" cy="52" r="2.4"/><circle cx="112" cy="60" r="2"/><circle cx="100" cy="62" r="2"/><circle cx="108" cy="70" r="2.4"/><circle cx="98" cy="72" r="1.8"/></g>' +
    '<g stroke="#3e8e4f" stroke-width="2.4" fill="none"><path d="M104 88 Q102 78 96 74"/><path d="M106 88 Q108 77 114 73"/></g>' +
    '</g>';
}

export function renderScene(state) {
  const season = seasonOf(state);
  const sky = SKIES[season];
  const tool = TOOLS.find((t) => t.id === state.tool);
  const col = state.farmerBed % 6;
  const farmerX = 26 + col * 62;
  const msg = state.message.length > 74 ? state.message.slice(0, 73) + '…' : state.message;
  return '<svg viewBox="0 0 648 98" role="img" aria-label="Mira the keeper holding her watering can">' +
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + sky[0] + '"/><stop offset="1" stop-color="' + sky[1] + '"/></linearGradient></defs>' +
    '<rect width="648" height="98" fill="url(#sky)"/>' +
    '<circle cx="596" cy="24" r="16" fill="#ffd54f" stroke="#f2a007" stroke-width="2"/>' +
    '<g fill="#ffffff" opacity=".9"><ellipse cx="120" cy="20" rx="30" ry="9"/><ellipse cx="142" cy="15" rx="20" ry="8"/>' +
    '<ellipse cx="470" cy="16" rx="26" ry="8"/></g>' +
    '<path d="M0 78 Q140 58 300 74 Q470 88 648 70 L648 98 L0 98Z" fill="#7fb069"/>' +
    '<path d="M0 88 Q220 76 648 86 L648 98 L0 98Z" fill="#5d9248"/>' +
    '<g fill="#8a5a2b"><rect x="0" y="66" width="648" height="4"/></g>' +
    Array.from({ length: 18 }, (_, i) => '<rect x="' + (8 + i * 36) + '" y="58" width="6" height="18" rx="2" fill="#a06a35"/>').join('') +
    '<g><circle cx="622" cy="52" r="20" fill="#4e8f3a"/><circle cx="604" cy="60" r="14" fill="#5da244"/>' +
    '<rect x="619" y="66" width="6" height="16" fill="#6b4423"/></g>' +
    lanternString(4, 20) +
    farmerFigure(farmerX) +
    '<g><rect x="330" y="34" width="300" height="40" rx="12" fill="#fffdf4" stroke="#c99a55" stroke-width="2"/>' +
    '<path d="M330 56 L314 62 L332 66Z" fill="#fffdf4" stroke="#c99a55"/>' +
    '<text x="344" y="52" font-size="13" font-weight="700" fill="#4c2a0e">Mira · ' + tool.icon + ' ' + tool.name + ' in hand</text>' +
    '<text x="344" y="68" font-size="11.5" fill="#6b4423">' + msg.replace(/^Mira: /, '') + '</text></g>' +
    '<text x="10" y="94" font-size="11" font-weight="800" fill="#2e4a22">🌻 ' + season + ' garden · ' +
      WEATHER[weatherForDay(season, state.day)].icon + ' ' + WEATHER[weatherForDay(season, state.day)].label + ' today</text>' +
    '</svg>';
}
