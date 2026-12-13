// Ícones em SVG inline. Traço: Lucide (licença ISC), exceto a logo, que é própria.
const svg = (corpo, tam = 24, extra = '') =>
  `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${corpo}</svg>`;

export const voltar = (t) => svg('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', t);
export const lista = (t) =>
  svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h.01M8 12h.01M8 16h.01M11 8h5M11 12h5M11 16h5"/>', t);
export const seta = (t) => svg('<path d="m9 18 6-6-6-6"/>', t);
export const copiar = (t) =>
  svg('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>', t);
export const ok = (t) => svg('<path d="M20 6 9 17l-5-5"/>', t);
export const okCirculo = (t) => svg('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>', t);
export const usuario = (t) => svg('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', t);
export const documento = (t) =>
  svg('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>', t);
export const telefone = (t) =>
  svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>', t);

// Mão com indicador + seta → (gesto de deslizar)
export const mao = (t) =>
  svg('<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5.5M12 10a1.5 1.5 0 0 1 3 0v1.5M15 11a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1c-2 0-3.2-.7-4.3-1.8l-3-3a1.5 1.5 0 0 1 2.1-2.1L9 16"/><path d="M15 4h6M19 2l2 2-2 2"/>', t);

// Logo provisória própria (P10): bilhete vertical com monograma "CD".
export const logo = () =>
  `<svg width="38" height="48" viewBox="0 0 38 48" aria-label="Cine Demo" role="img">
    <path d="M6 0h26a6 6 0 0 1 6 6v12a6 6 0 0 0 0 12v12a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V30a6 6 0 0 0 0-12V6a6 6 0 0 1 6-6Z" fill="currentColor"/>
    <text x="19" y="29.5" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="15" style="fill: var(--bg)">CD</text>
  </svg>`;
