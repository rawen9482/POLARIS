// Coherent custom SVG icon system (consistent 1.65px stroke, round caps/joins).
// Zero emojis or external icon fonts required.

const ICON_PATHS = {
  home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',
  school: '<path d="M2.5 9.5L12 4.5l9.5 5L12 14.5 2.5 9.5z"/><path d="M6 11.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/><path d="M21.5 9.5v6"/>',
  projects: '<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><path d="M13.5 16.75h7M17 13.5v6.5"/>',
  vault: '<path d="M5 4.5h11a2 2 0 0 1 2 2v13l-6-3-6 3v-13a2 2 0 0 1 2-2z"/><path d="M9 9h6"/>',
  sync: '<path d="M20 12a8 8 0 0 0-13.7-5.6L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 12a8 8 0 0 0 13.7 5.6L20 15.5"/><path d="M20 19.5v-4h-4"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 20.5s6.5-5.2 6.5-10a6.5 6.5 0 1 0-13 0c0 4.8 6.5 10 6.5 10z"/><circle cx="12" cy="10.5" r="2.2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/><path d="M10.5 11v5M13.5 11v5"/>',
  edit: '<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/>',
  spark: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',
  attach: '<path d="M20.5 11.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.6 1.6 0 0 1-2.3-2.3l8.1-8.1"/>',
  file: '<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12V3.5z"/><path d="M14 3.5V8h4.5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',
  shield: '<path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',
  backup: '<ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/><path d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/>',
  export: '<path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3"/>',
  logout: '<path d="M9.5 4.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M15 8.5l4 3.5-4 3.5"/><path d="M19 12H9.5"/>',
  alert: '<path d="M12 4L3.5 19h17L12 4z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.8 16.5 21 15 13.5"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  book: '<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  decision: '<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="17.5" r="2.5"/><path d="M8.5 8.2L11 15.2M15.5 8.2L13 15.2"/>',
  play: '<polygon points="7 5 19 12 7 19 7 5"/>',
  server: '<rect x="3.5" y="4.5" width="17" height="6" rx="1"/><rect x="3.5" y="13.5" width="17" height="6" rx="1"/><circle cx="7" cy="7.5" r="0.8" fill="currentColor"/><circle cx="7" cy="16.5" r="0.8" fill="currentColor"/>',
  car: '<path d="M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13"/><rect x="3.5" y="13" width="17" height="5" rx="1.5"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="16.5" cy="18" r="1.5"/>',
  message: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-5 4v-4.5V5.5z"/><path d="M8.5 8.5h7M8.5 11.8h4.5"/>',
};

export function icon(name, { size = 16, className = '' } = {}) {
  const path = ICON_PATHS[name] || '';
  return `<svg class="p-ico ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

export function polarisBrandMark({ size = 28 } = {}) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#080B12" stroke="rgba(66,200,255,0.45)" stroke-width="1.25"/>
    <circle cx="20" cy="20" r="13" stroke="rgba(66,200,255,0.42)" stroke-width="1.1" stroke-dasharray="4 3"/>
    <path d="M20 6.5L22.5 17.5L33.5 20L22.5 22.5L20 33.5L17.5 22.5L6.5 20L17.5 17.5L20 6.5Z" fill="rgba(66,200,255,0.22)" stroke="#42C8FF" stroke-width="1.3"/>
    <circle cx="20" cy="20" r="3" fill="#080B12" stroke="#42C8FF" stroke-width="1.2"/>
    <circle cx="20" cy="20" r="1.4" fill="#FF405C"/>
  </svg>`;
}
