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

export async function getCampers({ page, limit, filters }) {
    const params = new URLSearchParams();
    params.set("page", page);
    params.set("limit", limit);

    if (filters?.location) params.set("location", filters.location.trim());
    if (filters?.form) params.set("form", filters.form);

    featureKeys.forEach((k) => {
        if (filters?.[k]) params.set(k, "true");
    });

    const { data } = await api.get(`/campers?${params.toString()}`);
    return toArray(data); // <-- завжди масив
}

export async function getCamperById(id) {
    const { data } = await api.get(`/campers/${id}`);
    return data;
}
