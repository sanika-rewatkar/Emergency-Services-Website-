const blade = "M7.85 4.81a8.3 8.3 0 0 1 8.3 0l-2.57 4.46a3.15 3.15 0 0 0-3.16 0Z";

const icons = {
  phone: '<path d="M5 3h4l2 5-2.5 2a14 14 0 0 0 5.5 5.5l2-2.5 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
  fire: '<path d="M12 22c-4.4 0-7-2.9-7-6.5 0-2.5 1.4-4.7 3.5-6.5.1 2.3 1.1 3.3 2 3.6C8.5 8.1 13 6.8 12.5 2c4.1 2.7 6.5 7.6 6.5 13.5 0 3.6-2.6 6.5-7 6.5Z"/><path d="M12 22c-1.6 0-2.7-1.2-2.7-2.7 0-1.2 1-2.3 2.7-4.3 1.7 2 2.7 3.1 2.7 4.3 0 1.5-1.1 2.7-2.7 2.7Z"/>',
  medical: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"/>',
  trauma: '<rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="m8 10 6 6m-4-8 6 6"/>',
  pregnancy: '<circle cx="11" cy="4" r="2"/><path d="M10 22v-6H8l1-6a3 3 0 0 1 5-1c1 1 1 2 2 3a3 3 0 0 1-1 5h-2v5m-2-9 4 2"/>',
  shield: '<path d="m12 2 8 3v6c0 5-3.7 8.4-8 11-4.3-2.6-8-6-8-11V5Z"/><path d="M12 7v5m0 4h.01"/>',
  heart: '<path d="M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-4 4 0 10 8 15 8-5 12-11 8-15Z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
  hazard: '<path d="M9 3h6m-5 0v7l-6 8a2 2 0 0 0 1.6 3h12.8a2 2 0 0 0 1.6-3l-6-8V3M7 15h10m-7 3h.01m4-1h.01"/>',
  road: '<path d="M3 16v-3l2-6h14l2 6v3m-18 0h18m-16 0v2m14-2v2M5 13h14m-12 .5h.01m10 0h.01"/>',
  water: '<path d="M2 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M6 9l2-4h8l2 4"/>',
  rescue: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m6 6 3 3m6 6 3 3m0-12-3 3m-6 6-3 3"/>',
  weather: '<path d="M6 15a4 4 0 1 1 1-7.9 5 5 0 0 1 9.5 1.3A3.5 3.5 0 1 1 18 15h-1"/><path d="m12 12-3 5h4l-2 4"/>',
  building: '<path d="M3 21h18M5 21V4h10v17m0-13h4v13M8 8h.01M12 8h.01M8 12h.01m4-.0h.01M8 16h.01m4 0h.01"/>',
  crowd: '<circle cx="12" cy="7" r="2.5"/><path d="M7 19v-2a5 5 0 0 1 10 0v2Zm-5-3a4 4 0 0 1 4-4m16 4a4 4 0 0 0-4-4"/><circle cx="5" cy="8" r="1.5"/><circle cx="19" cy="8" r="1.5"/>',
  health: '<path d="M12 2c-2.4 4-6.5 8.1-6.5 12a6.5 6.5 0 0 0 13 0c0-3.9-4.1-8-6.5-12Z"/><path d="M12 11v6m-3-3h6"/>',
  bolt: '<path d="m13 2-8 12h6l-1 8 9-12h-6Z"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  train: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 10h14m-7-7v7m-3 5h.01m6 0h.01M8 18l-3 4m11-4 3 4M7 20h10"/>',
  plane: '<path d="m12 2 2 2v5l7 4v2l-7-2v5l3 2v1l-5-1-5 1v-1l3-2v-5l-7 2v-2l7-4V4Z"/>',
  temperature: '<path d="M10 14.8V5a2 2 0 0 1 4 0v9.8a4.2 4.2 0 1 1-4 0Z"/><path d="M12 17v-6m4-4h3m-3 4h2"/>',
  cold: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-.9L7 5m10 14-1-4 4-1M7 19l1-4-4-1m16-4-4-.9L17 5"/>',
  animal: '<ellipse cx="5" cy="10" rx="2" ry="3"/><ellipse cx="10" cy="6" rx="2" ry="3"/><ellipse cx="15" cy="6" rx="2" ry="3"/><ellipse cx="20" cy="10" rx="2" ry="3"/><path d="M12.5 13c-2.2 0-5.5 4-5.5 6 0 1.4 1.3 2 2.5 1.8l3-.8 3 .8c1.2.2 2.5-.4 2.5-1.8 0-2-3.3-6-5.5-6Z"/>',
  unknown: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.1-1.5 2.4m0 3h.01"/>',
  radiation: `<circle cx="12" cy="12" r="11" fill="#ffcd43" stroke="none"/><g fill="#1c252e" stroke="none"><circle cx="12" cy="12" r="1.8"/>${[60, 180, 300].map((angle) => `<path d="${blade}" transform="rotate(${angle} 12 12)"/>`).join("")}</g>`,
};

export function icon(name) {
  if (!Object.hasOwn(icons, name)) {
    throw new Error(`Unknown emergency icon: ${name}`);
  }

  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}
