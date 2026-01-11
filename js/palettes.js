// js/palettes.js

// === HAMA MIDI ===
// Цвета максимально точные, стандартизированная палитра
const PALETTE_HAMA = [
    { name: "Black (18)", hex: "#1A1A1A" },
    { name: "White (01)", hex: "#FFFFFF" },
    { name: "Cream (02)", hex: "#FEE7C8" },
    { name: "Yellow (03)", hex: "#FFDD00" },
    { name: "Red (05)", hex: "#DA0034" },
    { name: "Pink (06)", hex: "#FF8DC8" },
    { name: "Dark Blue (09)", hex: "#0033A2" },
    { name: "Light Blue (10)", hex: "#4CA7FF" },
    { name: "Green (12)", hex: "#00A86B" },
    { name: "Light Green (13)", hex: "#8CFF9A" },
    { name: "Light Brown (17)", hex: "#B98050" },
    { name: "Dark Brown (26)", hex: "#6B3C10" },
    { name: "Grey (17)", hex: "#A7A7A7" },
    { name: "Turquoise (48)", hex: "#00D1D1" },
    { name: "Purple (08)", hex: "#6B28D4" },
    { name: "Pastel Purple (94)", hex: "#D9C8FF" }
];

// === PERLER ===
const PALETTE_PERLER = [
    { name: "Black", hex: "#000000" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Blush", hex: "#FFC6A1" },
    { name: "Hot Coral", hex: "#FF6E6E" },
    { name: "Raspberry", hex: "#D6288B" },
    { name: "Bubblegum", hex: "#FF9CD7" },
    { name: "Cheddar", hex: "#FFB400" },
    { name: "Butterscotch", hex: "#FFDF7B" },
    { name: "Light Blue", hex: "#6ACBFF" },
    { name: "Turquoise", hex: "#00D0FF" },
    { name: "Dark Green", hex: "#007A3D" },
    { name: "Parrot Green", hex: "#54FF87" },
    { name: "Purple", hex: "#7E2BDA" },
    { name: "Lavender", hex: "#C49CFF" }
];

// === ARTKAL S — одна из самых точных палитр ===
const PALETTE_ARTKAL = [
    { name: "S01 White", hex: "#FFFFFF" },
    { name: "S02 Black", hex: "#000000" },
    { name: "S15 Skin", hex: "#FFD5B5" },
    { name: "S27 Peach", hex: "#FBC195" },
    { name: "S22 Rose Pink", hex: "#FF8CC8" },
    { name: "S20 Red", hex: "#C70039" },
    { name: "S14 Yellow", hex: "#FFE600" },
    { name: "S65 Pastel Purple", hex: "#DCC8FF" },
    { name: "S36 Purple", hex: "#6028D9" },
    { name: "S72 Pastel Blue", hex: "#A9E2FF" },
    { name: "S30 Light Blue", hex: "#4CC5FF" },
    { name: "S40 Green", hex: "#00A65E" },
    { name: "S43 Light Green", hex: "#91FF8C" },
    { name: "S94 Dark Brown", hex: "#472A10" }
];


// Режимы выбора пользователем
const PALETTES = {
    "hama": PALETTE_HAMA,
    "perler": PALETTE_PERLER,
    "artkal": PALETTE_ARTKAL
};
