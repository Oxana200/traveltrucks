import {
    IconAc,
    IconShower,
    IconCupHot,
    IconTv,
    IconFridge,
    IconMicrowave,
    IconGas,
    IconWater,
} from "../assets/icons";

// базова мапа
const RAW = {
    AC: IconAc,
    bathroom: IconShower,
    kitchen: IconCupHot,
    TV: IconTv,
    radio: undefined,        // окремої іконки немає — лишаємо текст
    refrigerator: IconFridge,
    microwave: IconMicrowave,
    gas: IconGas,
    water: IconWater,
};

// безпечно повертаємо компонент або null (щоб не рендерити data:URL)
export const FEATURE_ICON_BY_KEY = Object.fromEntries(
    Object.entries(RAW).map(([k, V]) => {
        const isComponent = typeof V === "function" || (V && typeof V === "object");
        return [k, isComponent ? V : null];
    })
);
