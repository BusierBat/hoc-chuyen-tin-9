// ============================================================
// ICONS — bộ icon SVG inline (không dùng emoji làm icon)
// ============================================================
const ICONS_PATH = {
  flame:'<path fill="currentColor" stroke="none" d="M12 2c.5 2.6-.6 4.3-2 5.9C8.4 9.6 7 11.4 7 14a5 5 0 0 0 10 0c0-2.3-1-4.1-2.2-5.7-.3 1.4-1 2.3-1.9 2.9.5-2.9.2-6.1-.9-9.2z"/>',
  bolt:'<path fill="currentColor" stroke="none" d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>',
  check:'<path d="M4 12.5l5 5L20 6.5"/>',
  cross:'<path d="M6 6l12 12M18 6L6 18"/>',
  dot:'<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 0-2 2V5z"/><path d="M19 3v18"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  pencil:'<path d="M17 3.5 20.5 7 8 19.5 4 21l1.5-4L17 3.5z"/>',
  keyboard:'<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 11h.01M11 11h.01M15 11h.01M18 11h.01M7 14.5h10"/>',
  send:'<path d="M21 3 10 14M21 3l-7 19-4-8-8-4 19-7z"/>',
  download:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M4 19h16"/>',
  refresh:'<path d="M20 11A8 8 0 1 0 18.5 16M20 4v7h-7"/>',
  play:'<path fill="currentColor" stroke="none" d="M7 4.5v15l13-7.5-13-7.5z"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  unlock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 4-4h4"/>',
  lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 5H5a3 3 0 0 0 3 4M16 5h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4v4"/>',
  warn:'<path d="M12 3 2.5 20h19L12 3z"/><path d="M12 9v5M12 17.5v.01"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.6 1 1.5 1 2.5h6c0-1 .3-1.9 1-2.5A6 6 0 0 0 12 3z"/>',
  code:'<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'
};
function svgIc(name, sz){
  return '<svg viewBox="0 0 24 24" width="'+(sz||14)+'" height="'+(sz||14)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-2px" aria-hidden="true">'+(ICONS_PATH[name]||'')+'</svg>';
}
