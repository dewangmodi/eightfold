export const SIZES = ["S", "M", "L"];

export const SIZE_TO_INDEX_MAP: { [key: string]: number } = {};
SIZES.forEach((size, index) => {
    SIZE_TO_INDEX_MAP[size] = index;
});
