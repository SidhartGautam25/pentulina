import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');

    if (token?.value === 'authenticated') {
        return NextResponse.json({ loggedIn: true });
    }

    return NextResponse.json({ loggedIn: false }, { status: 401 });
}
