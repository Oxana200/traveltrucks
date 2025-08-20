// Уніфікований список міст із даних бекенда
export const CITIES = [
    "Kyiv",
    "Poltava",
    "Dnipro",
    "Odesa",
    "Kharkiv",
    "Sumy",
    "Lviv",
];

// Перетворює назву міста в точний location рядок для бекенда
export const toLocation = (city) => (city ? `Ukraine, ${city}` : "");
