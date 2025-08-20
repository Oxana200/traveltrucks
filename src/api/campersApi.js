import { api } from "./axiosInstance";

const featureKeys = [
    "AC",
    "bathroom",
    "kitchen",
    "TV",
    "radio",
    "refrigerator",
    "microwave",
    "gas",
    "water",
];

// Нормалізатор відповіді до масиву
const toArray = (data) => {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    return [];
};

/**
 * Отримати список кемперів з бекенду.
 * Підтримує { signal } для скасування попередніх запитів.
 */
export async function getCampers({ page, limit, filters, signal } = {}) {
    const params = new URLSearchParams();
    params.set("page", page);
    params.set("limit", limit);

    if (filters?.location) params.set("location", filters.location.trim());
    if (filters?.form) params.set("form", filters.form);

    featureKeys.forEach((k) => {
        if (filters?.[k]) params.set(k, "true");
    });

    const { data } = await api.get(`/campers?${params.toString()}`, { signal });
    return toArray(data);
}

/**
 * Отримати деталі кемпера за ID.
 * Підтримує { signal } для скасування попередніх запитів.
 */
export async function getCamperById(id, { signal } = {}) {
    const { data } = await api.get(`/campers/${id}`, { signal });
    return data;
}
