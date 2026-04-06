import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'password123'; // Super simple hardcoded credentials

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { username, password } = body;

        // Verify credentials
        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            const cookieStore = await cookies();
            // Set simple HTTP-only cookie
            cookieStore.set('admin_token', 'authenticated', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/',
                maxAge: 60 * 60 * 24 // 24 hours
            });

            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    } catch (err) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
