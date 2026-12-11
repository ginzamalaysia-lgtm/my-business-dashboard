// Line icons for the menu and the calendar, drawn as inline SVG so nothing is downloaded
// (the page may not load fonts or images from anywhere). Each icon is a 24×24 path list;
// colour follows the text (stroke: currentColor in style.css).

const PATHS = {
  overview: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h6v6h-6z'],
  sales: ['M6 3h12v18l-3-2-3 2-3-2-3 2z', 'M9 8h6', 'M9 12h6'],
  customers: ['M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5', 'M16 4.5a3.5 3.5 0 0 1 0 7', 'M18 14.8c1.8.8 3 2.6 3.5 5.2'],
  payments: ['M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z', 'M3 10h18', 'M16 14.5h2'],
  stock: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M4 7.5l8 4.5 8-4.5', 'M12 12v9'],
  tasks: ['M5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4z', 'M8.5 12.5l2.5 2.5 4.5-5'],
  calendar: ['M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5z', 'M4 10h16', 'M9 3v4', 'M15 3v4'],
  brief: ['M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z', 'M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z'],
  chat: ['M5 5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 17h-7l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 5z', 'M8 10h8', 'M8 13h5'],
  about: ['M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17z', 'M12 11v5', 'M12 8h.01'],
  lock: ['M6.5 11h11A1.5 1.5 0 0 1 19 12.5v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-6A1.5 1.5 0 0 1 6.5 11z', 'M8 11V8a4 4 0 0 1 8 0v3'],
  file: ['M7 3h7l5 5v13H7z', 'M14 3v5h5'],
  left: ['M15 6l-6 6 6 6'],
  right: ['M9 6l6 6-6 6'],
  payment: ['M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17z', 'M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.6.8-2.6 2s1.1 1.6 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.1 0-2-.4-2.5-1.2', 'M12 6.5V8', 'M12 16v1.5'],
  followup: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2'],
  completion: ['M3 6h11v10H3z', 'M14 10h4l3 3v3h-7', 'M7 19.3a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z', 'M17 19.3a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z'],
  task: ['M5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4z', 'M8.5 12.5l2.5 2.5 4.5-5'],
  entry: ['M5 4h10l4 4v12H5z', 'M9 12h6', 'M9 16h4'],
};

// Menu icons: one bagel flavour per page, drawn in colour (flavour colours are the
// --bagel-* variables in style.css, picked by the class bagel-<flavour>). Each bagel is a
// ring with a hole; `bits` are its toppings as [x, y, radius].
const BAGELS = {
  overview: { flavour: 'matcha', bits: [[7, 9, 1.1], [16.5, 7.5, 1.1], [17, 15.5, 1.1], [8.5, 17, 1.1], [12, 5.2, 1]] },        // Matcha Adzuki Mochi: red beans
  sales: { flavour: 'original', bits: [[7.5, 8, 0.6], [11, 5.5, 0.6], [16, 7, 0.6], [18, 12.5, 0.6], [15.5, 17.5, 0.6], [9.5, 18, 0.6], [6, 14, 0.6]] }, // Original: a few seeds
  customers: { flavour: 'blueberry', bits: [[7.5, 8.5, 1.4], [16, 7.5, 1.4], [16.5, 16, 1.4], [8, 16.5, 1.4]] },             // Wild Blueberry
  payments: { flavour: 'chocolate', bits: [[7.5, 8.5, 0.9], [12, 5.5, 0.9], [17, 9.5, 0.9], [16, 16.5, 0.9], [10, 18, 0.9], [6, 13.5, 0.9]] }, // Dark Chocolate: chips
  stock: { flavour: 'walnut', bits: [[7.5, 8, 1.2], [16.5, 8.5, 1.2], [12, 18.3, 1.2], [6, 14.5, 0.7], [18, 14, 0.7]] },        // Wholemeal Walnut
  tasks: { flavour: 'coffee', bits: [[8, 7.5, 1.2], [17, 10, 1.2], [9, 17.5, 1.2], [15.5, 17, 0.8]] },                        // Coffee Pecan
  calendar: { flavour: 'reddate', bits: [[7.5, 8, 1.1], [16.5, 8, 1.1], [17, 16, 1.1], [7.5, 16, 1.1], [12, 5.2, 0.8], [12, 18.8, 0.8]] }, // Red Date Longan 五红
  brief: { flavour: 'pandan', bits: [[7.5, 8.5, 0.8], [11.5, 5.5, 0.8], [16.5, 8, 0.8], [18, 13.5, 0.8], [14.5, 18, 0.8], [8.5, 17.5, 0.8], [5.8, 12.5, 0.8]] }, // Pandan Coconut: coconut
  chat: { flavour: 'sweetpotato', bits: [[8, 8, 1.2], [16, 8.5, 1.2], [12, 18.3, 1.2]] },                                   // Sweet Potato Mochi
  about: { flavour: 'sesame', bits: [[7.5, 8.5, 0.55], [11, 5.4, 0.55], [15.5, 6.5, 0.55], [18.4, 11, 0.55], [17, 16, 0.55], [12.5, 18.6, 0.55], [8, 17, 0.55], [5.6, 13, 0.55]] }, // Black Sesame Mochi
};
// A ring: outer circle r 9.5, hole r 3 (even-odd fill leaves the hole empty).
const RING = 'M12 2.5a9.5 9.5 0 1 0 0 19a9.5 9.5 0 1 0 0-19zM12 9a3 3 0 1 1 0 6a3 3 0 1 1 0-6z';
const SHINE = 'M6.2 9.2a6.6 6.6 0 0 1 3.6-3.9';

const SVG = 'http://www.w3.org/2000/svg'; // XML namespace name, not a network address

function bagel(spec, cls) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', `ico bagel bagel-${spec.flavour} ${cls}`.trim());
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const part = (tag, attrs) => {
    const el = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    svg.append(el);
  };
  part('path', { d: RING, 'fill-rule': 'evenodd', class: 'bagel-dough' });
  part('path', { d: SHINE, class: 'bagel-shine' });
  for (const [cx, cy, r] of spec.bits) part('circle', { cx, cy, r, class: 'bagel-bit' });
  return svg;
}

export function icon(name, cls = '') {
  if (BAGELS[name]) return bagel(BAGELS[name], cls);
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', `ico ${cls}`.trim());
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  for (const d of PATHS[name] || []) {
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('d', d);
    svg.append(p);
  }
  return svg;
}
