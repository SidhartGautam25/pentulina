import { defaultProducts, saveProducts } from '@/lib/products';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    const cookieStore = await cookies();
    if (cookieStore.get('admin_token')?.value !== 'authenticated') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        await saveProducts(defaultProducts);
        return NextResponse.json({ success: true, products: defaultProducts });
    } catch (err) {
        return NextResponse.json({ error: 'Could not reset products' }, { status: 500 });
    }
}
