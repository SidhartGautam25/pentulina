import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST() {
    const cookieStore = await cookies();
    // Delete by setting maxAge to 0 essentially
    cookieStore.delete('admin_token');

    return NextResponse.json({ success: true });
}
