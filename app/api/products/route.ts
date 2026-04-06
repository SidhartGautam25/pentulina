import { getProducts, saveProducts } from '@/lib/products';
import { Product } from '@/lib/types';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function GET() {
    try {
        const products = await getProducts();
        return NextResponse.json({ products });
    } catch (err) {
        return NextResponse.json({ error: 'Could not load products' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    const cookieStore = await cookies();
    if (cookieStore.get('admin_token')?.value !== 'authenticated') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const formData = await req.formData();
        const image = formData.get('image') as File | null;
        const name = formData.get('name')?.toString() || '';
        const price = parseFloat(formData.get('price')?.toString() || '0');
        const description = formData.get('description')?.toString() || '';

        if (!image || !name) {
            return NextResponse.json({ error: 'Image and name are required' }, { status: 400 });
        }

        // Generate unique ID and filename
        const id = `p-${Date.now()}`;
        const ext = image.name.split('.').pop() || 'tmp';
        const filename = `${id}.${ext}`;
        const imagePathUrl = `/images/products/${filename}`;
        const absolutePath = path.join(process.cwd(), 'public', 'images', 'products', filename);

        // Read file and write to public directory
        const buffer = Buffer.from(await image.arrayBuffer());
        // Ensure directory exists
        await fs.mkdir(path.dirname(absolutePath), { recursive: true });
        await fs.writeFile(absolutePath, buffer);

        // Append to JSON data
        const products = await getProducts();
        const newProduct: Product = {
            id,
            name,
            price,
            description,
            image: imagePathUrl
        };
        products.unshift(newProduct); // add at start
        await saveProducts(products);

        return NextResponse.json({ success: true, product: newProduct });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to upload product' }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    const cookieStore = await cookies();
    if (cookieStore.get('admin_token')?.value !== 'authenticated') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const url = new URL(req.url);
        const id = url.searchParams.get('id');
        if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

        const products = await getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        // Optionally, delete the image from filesystem
        const product = products[index];
        if (product.image) {
            try {
                // simple sanitize
                const filename = path.basename(product.image);
                const aPath = path.join(process.cwd(), 'public', 'images', 'products', filename);
                await fs.unlink(aPath);
            } catch (e) {
                // ignore unlink errors if file doesn't exist
            }
        }

        products.splice(index, 1);
        await saveProducts(products);

        return NextResponse.json({ success: true });
    } catch (err) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
