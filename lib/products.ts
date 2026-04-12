import fs from 'fs/promises';
import path from 'path';
import { Product } from './types';
import { connectToDatabase } from './db';
import ProductModel from './models/Product';
import { uploadBuffer } from './cloudinary';

const INSTAGRAM_URL = 'https://www.instagram.com/_petulina__/';

export const defaultProducts: Product[] = [
    {
        id: 'p-1',
        name: 'Strawberry Keychain',
        price: 249,
        description: 'Cute handmade keychain for gifting',
        image: '/images/products/Strawberry Keychain.jpeg',
        link: INSTAGRAM_URL
    },
    {
        id: 'p-2',
        name: 'Cupcake Keychain',
        price: 249,
        description: 'Pastel cupcake style pipe cleaner keychain',
        image: '/images/products/Cupcake Keychain.jpeg',
        link: INSTAGRAM_URL
    },
    {
        id: 'p-3',
        name: 'Dessert Keychain',
        price: 249,
        description: 'Mini dessert theme in soft handmade style',
        image: '/images/products/Dessert Keychain.jpeg',
        link: INSTAGRAM_URL
    },
    {
        id: 'p-4',
        name: 'Mini cake keychain',
        price: 249,
        description: 'Pocket-friendly mini cake keychain',
        image: '/images/products/Mini cake keychain.jpeg',
        link: INSTAGRAM_URL
    },
    {
        id: 'p-5',
        name: 'Lavender-blue charm bouquet',
        price: 599,
        description: 'Soft pastel bouquet with a dreamy lavender tone',
        image: '/images/products/Lavender-blue charm bouquet.jpeg',
        link: INSTAGRAM_URL
    },
    {
        id: 'p-6',
        name: 'Soft rosy pink bouquet (M)',
        price: 699,
        description: 'Medium bouquet in elegant rosy pink shades',
        image: '/images/products/Soft rosy pink bouquet (M).jpeg',
        link: INSTAGRAM_URL
    },
    {
        id: 'p-7',
        name: 'Soft rosy pink bouquet (S)',
        price: 549,
        description: 'Small bouquet in soft rosy pink shades',
        image: '/images/products/Soft rosy pink bouquet (S).jpeg',
        link: INSTAGRAM_URL
    }
];

function mapProduct(doc: any): Product {
    return {
        id: doc.id,
        name: doc.name,
        price: doc.price,
        description: doc.description,
        image: doc.image,
        link: doc.link
    };
}

export async function getProducts(): Promise<Product[]> {
    await connectToDatabase();
    const products = await ProductModel.find().sort({ createdAt: -1 }).lean();
    return products.map(mapProduct);
}

export async function getProductById(id: string): Promise<(Product & { imagePublicId: string }) | null> {
    await connectToDatabase();
    const product = await ProductModel.findOne({ id }).lean();
    if (!product) {
        return null;
    }

    return {
        id: product.id,
        name: product.name,
        price: product.price,
        description: product.description,
        image: product.image,
        imagePublicId: product.imagePublicId
    };
}

export async function createProductWithImage(input: {
    name: string;
    price: number;
    description?: string;
    image: string;
    imagePublicId: string;
    link?: string;
}): Promise<Product> {
    await connectToDatabase();
    const product = await ProductModel.create({
        id: `p-${Date.now()}`,
        ...input
    });
    return mapProduct(product);
}

export async function updateProductById(id: string, input: {
    name: string;
    price: number;
    description?: string;
    link?: string;
    image?: string;
    imagePublicId?: string;
}): Promise<Product | null> {
    await connectToDatabase();
    const product = await ProductModel.findOneAndUpdate(
        { id },
        { $set: input },
        { new: true, lean: true }
    );

    return product ? mapProduct(product) : null;
}

export async function deleteProductById(id: string): Promise<boolean> {
    await connectToDatabase();
    const result = await ProductModel.deleteOne({ id });
    return result.deletedCount === 1;
}

export async function resetProducts(): Promise<Product[]> {
    await connectToDatabase();
    await ProductModel.deleteMany({});

    const createdProducts: Product[] = [];

    for (const product of defaultProducts) {
        let image = product.image;
        let imagePublicId = '';

        if (image.startsWith('/images/products/')) {
            try {
                const absolutePath = path.join(process.cwd(), 'public', image);
                const buffer = await fs.readFile(absolutePath);
                const uploadResult = await uploadBuffer(buffer, {
                    folder: 'devua_products/defaults',
                    resource_type: 'image'
                });

                image = uploadResult.secure_url as string;
                imagePublicId = uploadResult.public_id as string;
            } catch (err) {
                console.warn('Failed to upload default product image:', err);
            }
        }

        const created = await ProductModel.create({
            id: product.id,
            name: product.name,
            price: product.price,
            description: product.description,
            image,
            link: product.link ?? INSTAGRAM_URL,
            imagePublicId: imagePublicId || ''
        });

        createdProducts.push(mapProduct(created));
    }

    return createdProducts;
}
