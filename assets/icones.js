/* icones.js — pictogrammes des métiers et des outils, dessinés pour ce site (32 x 32, trait) */
(function (root) {
  const S = p => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const I = {
    restaurant: '<path d="M4 23h24M6 23a10 10 0 0 1 20 0M16 13v-2.5M14.5 8.5h3M3 27h26"/>',
    brasserie: '<path d="M7 10h14v14a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3zM21 13h3a2.5 2.5 0 0 1 2.5 2.5v4A2.5 2.5 0 0 1 24 22h-3M11 14v8M14 14v8M17 14v8M7 10a3 3 0 0 1 1.5-5.500A4.500 4.500 0 0 1 17 4a3.200 3.200 0 0 1 4 6"/>',
    pizzeria: '<path d="M4 9c7-5 17-5 24 0L16 29zM6.500 13c5.500-3.500 13.500-3.500 19 0"/><circle cx="13" cy="16" r="1.600"/><circle cx="19" cy="17" r="1.600"/><circle cx="16" cy="22" r="1.400"/>',
    burger: '<path d="M5 13a11 8 0 0 1 22 0zM4 17c2 2 4 2 6 0s4-2 6 0 4 2 6 0 4-2 6 0M5 21h22v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM12 9.500h.1M17 8.500h.1M21 10.500h.1"/>',
    kebab: '<path d="M16 2v28M10 6h12l-2 5 1 5-2 5-1 5h-4l-1-5-2-5 1-5zM11 11h10M11 16h10M13 21h6M10 30h12"/>',
    sandwicherie: '<path d="M3 13c3-5 23-5 26 0 1 2-1 3-3 3H6c-2 0-4-1-3-3zM5 19c2 2 4 2 5.500 0S14 17 16 19s4 2 5.500 0 3.500-2 5.500 0M4 22h24c0 3-2 5-5 5H9c-3 0-5-2-5-5zM10 11.500l1.500-1M15 11l1.500-1M20 11.500l1.500-1"/>',
    creperie: '<path d="M3 24h26M6 24v3M26 24v3M4 20h24l-2 4H6zM8 20C8 12 14 7 24 8c1 6-2 11-7 12M12 20c0-5 4-9 12-12"/>',
    foodtruck: '<path d="M2 9h18v14H2zM20 13h5l5 5v5H20M5 9V6h12v3M5 12h10v5H5z"/><circle cx="8" cy="24.500" r="2.500"/><circle cx="24" cy="24.500" r="2.500"/>',
    darkkitchen: '<path d="M4 13l12-8 12 8v14H4zM9 27v-9h9v9M9 22h9M22 18h2v4h-2z"/>',
    sushi: '<path d="M3 20c0-3 3-4 6-4h14c3 0 6 1 6 4s-3 5-6 5H9c-3 0-6-2-6-5zM4 17c2-6 8-8 14-7 5 .500 8 3 10 6M10 11.500l3 4.500M16 10l3 6M22 11l2.500 5"/>',
    boulangerie: '<path d="M4 25C2 22 9 12 15 8S28 3 29 5s-3 9-9 14S6 28 4 25zM10 15l4 3M15 11l4 3M20 7.500l3.500 3"/>',
    patisserie: '<path d="M4 16h24v10H4zM4 21c3 2 5 2 8 0s5-2 8 0 5 2 8 0M6 16c0-4 4-6 10-6s10 2 10 6M16 10V7"/><circle cx="16" cy="5.500" r="1.700"/>',
    boucherie: '<path d="M4 6h17a6 6 0 0 1 6 6v5H4zM4 17v0M27 12h2v3h-2M8 17v9a2 2 0 0 0 4 0v-9"/><circle cx="8.500" cy="9.500" r="1.300"/>',
    traiteur: '<path d="M4 12h24v6H4zM6 18l1.500 8h17L26 18M9 12c0-3 3-5 7-5s7 2 7 5M16 7V5M10 22h12"/>',
    evenementiel: '<path d="M3 25h26M6 25V14M26 25V14M4 14h24l-3-4H7zM12 10V6h8v4M10 18h12M10 21h12"/>',
    poissonnerie: '<path d="M3 16c5-8 15-8 21-1l5-5v12l-5-5C18 24 8 24 3 16zM13 11c2 3 2 7 0 10"/><circle cx="8.500" cy="15" r="1"/>',
    fromagerie: '<path d="M3 16L20 6c5 0 9 4 9 10zM3 16h26v10H3z"/><circle cx="10" cy="21" r="2"/><circle cx="20" cy="20" r="1.500"/><circle cx="24" cy="24" r="1"/>',
    glacier: '<path d="M9 15l7 15 7-15M8 15h16M10 13a6 6 0 1 1 12 0M12.500 20.500l5-5.500M15 25l5.500-8"/>',
    jus: '<path d="M8 11h16l-2 18H10zM9 16h14M17 11l3-9h4"/><circle cx="15" cy="21" r="2.200"/>',
    coffee: '<path d="M5 12h18v9a6 6 0 0 1-6 6h-6a6 6 0 0 1-6-6zM23 14h2.500a3.500 3.500 0 0 1 0 7H23M10 8c-1.500-2 1.500-3 0-5M15 8c-1.500-2 1.500-3 0-5"/>',
    thermo: '<path d="M13 19V6a3 3 0 0 1 6 0v13a6 6 0 1 1-6 0zM16 11v11"/><circle cx="16" cy="24" r="2.200"/>',
    horloge: '<circle cx="16" cy="17" r="11"/><path d="M16 10v7l5 3M12 3h8"/>',
    loupe: '<circle cx="14" cy="14" r="9"/><path d="M21 21l8 8M10 14l3 3 5-6"/>',
    camion: '<path d="M2 8h17v15H2zM19 13h6l5 5v5H19"/><circle cx="8" cy="24.500" r="2.500"/><circle cx="24" cy="24.500" r="2.500"/>'
  };
  root.ICO = Object.fromEntries(Object.entries(I).map(([k, v]) => [k, S(v)]));
})(typeof window !== 'undefined' ? window : globalThis);
