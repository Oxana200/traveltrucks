// Прості контролери для аборту запитів списку та деталей
let listCtrl = null;
let detailsCtrl = null;

export const createListSignal = () => {
    if (listCtrl) listCtrl.abort();           // скасовуємо попередній запит
    listCtrl = new AbortController();
    return listCtrl.signal;
};

export const cancelList = () => {
    if (listCtrl) {
        listCtrl.abort();
        listCtrl = null;
    }
};

export const createDetailsSignal = () => {
    if (detailsCtrl) detailsCtrl.abort();     // скасовуємо попередній запит деталей
    detailsCtrl = new AbortController();
    return detailsCtrl.signal;
};

export const cancelDetails = () => {
    if (detailsCtrl) {
        detailsCtrl.abort();
        detailsCtrl = null;
    }
};
