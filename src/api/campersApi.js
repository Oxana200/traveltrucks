import { api } from "./axiosInstance";

const featureKeys = [
    "AC", "bathroom", "kitchen", "TV", "radio", "refrigerator", "microwave", "gas", "water",
];

// Нормалізує відповідь до масиву
const toArray = (data) => {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    return [];
};

const isCanceled = (err) =>
    err?.name === "CanceledError" || err?.message === "canceled" || err?.code === "ERR_CANCELED";

export async function getCampers({ page, limit, filters, signal } = {}) {
    const params = new URLSearchParams();
    params.set("page", page);
    params.set("limit", limit);
    if (filters?.location) params.set("location", filters.location.trim());
    if (filters?.form) params.set("form", filters.form);
    featureKeys.forEach((k) => { if (filters?.[k]) params.set(k, "true"); });

    try {
        const { data } = await api.get(`/campers?${params.toString()}`, { signal });
        return toArray(data);                          // успішно -> масив
    } catch (err) {
        if (isCanceled(err)) throw err;                // скасовано -> хай летить
        if (err?.response?.status === 404) return []; // "нічого не знайдено"
        throw err;                                     // інші помилки
    }
}

export async function getCamperById(id, { signal } = {}) {
    try {
        const { data } = await api.get(`/campers/${id}`, { signal });
        return data;                                   // об'єкт
    } catch (err) {
        if (isCanceled(err)) throw err;
        if (err?.response?.status === 404) return null;
        throw err;
    }
}
