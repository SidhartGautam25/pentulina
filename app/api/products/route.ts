import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createProductWithImage, deleteProductById, getProductById, getProducts, updateProductById } from '@/lib/products';
import { uploadBuffer, deleteImage } from '@/lib/cloudinary';

export async function GET() {
    try {
        const products = await getProducts();
        return NextResponse.json({ products });
    } catch (err) {
        console.error(err);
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
        const link = formData.get('link')?.toString().trim() || '';

        if (!image || !name) {
            return NextResponse.json({ error: 'Image and name are required' }, { status: 400 });
        }

        const buffer = Buffer.from(await image.arrayBuffer());
        const uploadResult = await uploadBuffer(buffer, {
            folder: 'devua_products',
            resource_type: 'image'
        });

        if (!uploadResult.secure_url || !uploadResult.public_id) {
            throw new Error('Cloudinary upload did not return a valid URL');
        }

        const newProduct = await createProductWithImage({
            name,
            price,
            description,
            link,
            image: uploadResult.secure_url as string,
            imagePublicId: uploadResult.public_id as string
        });

        return NextResponse.json({ success: true, product: newProduct });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to upload product' }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    const cookieStore = await cookies();
    if (cookieStore.get('admin_token')?.value !== 'authenticated') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const formData = await req.formData();
        const id = formData.get('id')?.toString();
        const image = formData.get('image') as File | null;
        const name = formData.get('name')?.toString() || '';
        const price = parseFloat(formData.get('price')?.toString() || '0');
        const description = formData.get('description')?.toString() || '';
        const link = formData.get('link')?.toString().trim() || '';

        if (!id || !name) {
            return NextResponse.json({ error: 'Product ID and name are required' }, { status: 400 });
        }

        const existingProduct = await getProductById(id);
        if (!existingProduct) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        let imageUrl = existingProduct.image;
        let publicId = existingProduct.imagePublicId;

        if (image) {
            const buffer = Buffer.from(await image.arrayBuffer());
            const uploadResult = await uploadBuffer(buffer, {
                folder: 'devua_products',
                resource_type: 'image'
            });

            if (!uploadResult.secure_url || !uploadResult.public_id) {
                throw new Error('Cloudinary upload did not return a valid URL');
            }

            imageUrl = uploadResult.secure_url as string;
            publicId = uploadResult.public_id as string;

            if (existingProduct.imagePublicId) {
                try {
                    await deleteImage(existingProduct.imagePublicId);
                } catch (error) {
                    console.warn('Cloudinary delete failed during update:', error);
                }
            }
        }

        const updatedProduct = await updateProductById(id, {
            name,
            price,
            description,
            link,
            image: imageUrl,
            imagePublicId: publicId
        });

        if (!updatedProduct) {
            return NextResponse.json({ error: 'Could not update product' }, { status: 500 });
        }

        return NextResponse.json({ success: true, product: updatedProduct });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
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

        const product = await getProductById(id);
        if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });

        if (product.imagePublicId) {
            try {
                await deleteImage(product.imagePublicId);
            } catch (error) {
                console.warn('Cloudinary delete failed:', error);
            }
        }

        const deleted = await deleteProductById(id);
        if (!deleted) {
            return NextResponse.json({ error: 'Could not delete product' }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
