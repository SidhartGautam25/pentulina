import { Product } from "./types";
import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'products.json');

// We still export this so that a reset can easily fall back to default
export const defaultProducts: Product[] = [
    {
        id: 'p-1',
        name: 'Strawberry Keychain',
        price: 249,
        description: 'Cute handmade keychain for gifting',
        image: '/images/products/Strawberry Keychain.jpeg'
    },
    {
        id: 'p-2',
        name: 'Cupcake Keychain',
        price: 249,
        description: 'Pastel cupcake style pipe cleaner keychain',
        image: '/images/products/Cupcake Keychain.jpeg'
    },
    {
        id: 'p-3',
        name: 'Dessert Keychain',
        price: 249,
        description: 'Mini dessert theme in soft handmade style',
        image: '/images/products/Dessert Keychain.jpeg'
    },
    {
        id: 'p-4',
        name: 'Mini cake keychain',
        price: 249,
        description: 'Pocket-friendly mini cake keychain',
        image: '/images/products/Mini cake keychain.jpeg'
    },
    {
        id: 'p-5',
        name: 'Lavender-blue charm bouquet',
        price: 599,
        description: 'Soft pastel bouquet with a dreamy lavender tone',
        image: '/images/products/Lavender-blue charm bouquet.jpeg'
    },
    {
        id: 'p-6',
        name: 'Soft rosy pink bouquet (M)',
        price: 699,
        description: 'Medium bouquet in elegant rosy pink shades',
        image: '/images/products/Soft rosy pink bouquet (M).jpeg'
    },
    {
        id: 'p-7',
        name: 'Soft rosy pink bouquet (S)',
        price: 549,
        description: 'Small bouquet in soft rosy pink shades',
        image: '/images/products/Soft rosy pink bouquet (S).jpeg'
    }
];

export async function getProducts(): Promise<Product[]> {
    try {
        const fileContent = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(fileContent);
    } catch {
        // If file doesn't exist or error reading, return defaults
        return defaultProducts;
    }
}

export async function saveProducts(products: Product[]): Promise<void> {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 4), 'utf-8');
}
