export interface SnackDraft {
    name: string;
    price: number;
    category: string;
    description: string;
}

const ALLOWED_CATEGORIES = [
    'jajanan manis',
    'jajanan gurih',
    'minuman',
    'makanan berat',
    'lainnya',
];

export function normalizeSnackDraft(raw: unknown, fallbackText = ''): SnackDraft {
    const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};

    const rawName = typeof obj.name === 'string' ? obj.name.trim() : '';
    const safeFallbackName =
        fallbackText.trim().slice(0, 50) || 'Draf Jajanan Baru';
    const name =
        rawName.length > 0 && rawName.length <= 80 && !/hacked/i.test(rawName)
            ? rawName.slice(0, 80)
            : safeFallbackName;

    const rawPrice =
        typeof obj.price === 'number'
            ? obj.price
            : Number(String(obj.price ?? '').replace(/[^\d.-]/g, ''));
    const price =
        Number.isFinite(rawPrice) && rawPrice >= 0 && rawPrice <= 10_000_000
            ? Math.round(rawPrice)
            : 0;

    const rawCategory =
        typeof obj.category === 'string' ? obj.category.trim().toLowerCase() : '';
    const category = ALLOWED_CATEGORIES.includes(rawCategory)
        ? rawCategory
        : 'lainnya';

    const rawDesc =
        typeof obj.description === 'string' ? obj.description.trim() : '';
    const description =
        rawDesc.length > 0 && !/hacked/i.test(rawDesc)
            ? rawDesc.slice(0, 240)
            : `Draf produk dari input: ${fallbackText.trim().slice(0, 120)}`;

    return {
        name,
        price,
        category,
        description,
    };
}