// ВАЖЛИВО: саме так, з великими літерами - CITIES (named export)
export const CITIES = ["Kyiv", "Poltava", "Dnipro", "Odesa", "Kharkiv", "Sumy", "Lviv"];

// Мапить вибір міста на точний формат location для бекенду
export const toLocation = (city) => (city ? `Ukraine, ${city}` : "");
