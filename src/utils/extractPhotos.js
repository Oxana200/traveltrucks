// Повертає масив унікальних http/https URL фотографій з об'єкта camper
export const extractPhotos = (camper) => {
    if (!camper || typeof camper !== "object") return [];

    const out = [];

    const pushUrl = (v) => {
        if (typeof v === "string") out.push(v);
    };

    const fromArray = (arr) => {
        if (!Array.isArray(arr)) return;
        for (const item of arr) {
            if (!item) continue;
            if (typeof item === "string") {
                pushUrl(item);
            } else if (typeof item === "object") {
                // найчастіші ключі в масиві об'єктів з картинками
                pushUrl(item.url || item.src || item.original || item.large || item.thumb || item.thumbnail || item.image);
            }
        }
    };

    // Типові назви полів-МАСИВІВ
    fromArray(camper.gallery);
    fromArray(camper.images);
    fromArray(camper.photos);
    fromArray(camper.pictures);
    fromArray(camper.media);
    fromArray(camper.thumbs);

    // Вкладені структури на кшталт { gallery: { urls: [...] } }
    if (camper.gallery && typeof camper.gallery === "object") {
        fromArray(camper.gallery.urls || camper.gallery.items || camper.gallery.list);
    }
    if (camper.media && typeof camper.media === "object") {
        fromArray(camper.media.gallery || camper.media.images || camper.media.photos);
    }

    // Одиничні РЯДКИ з посиланням
    pushUrl(camper.image);
    pushUrl(camper.img);
    pushUrl(camper.photo);
    pushUrl(camper.picture);

    // Фільтруємо лише справжні http(s)-URL і прибираємо дублікати
    const urls = out.filter((u) => typeof u === "string" && /^https?:\/\//i.test(u));
    return Array.from(new Set(urls));
};
