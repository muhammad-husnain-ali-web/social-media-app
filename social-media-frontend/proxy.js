import { NextResponse } from 'next/server'
import { verifyToken } from './lib/verifyUser';

// This function can be marked `async` if using `await` inside
export async function proxy(request) {

    const token = request.cookies.get("token")?.value;
    const path = request.nextUrl.pathname.startsWith('/auth')
    const payload = await verifyToken(token);
    if (!payload && !path) {
        return NextResponse.redirect(new URL(`${process.env.NEXT_PUBLIC_HOST}/auth/login`, request.url))
    }

    if (payload && path) {
        return NextResponse.redirect(new URL('/', request.url))

    }
    return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
    matcher: ['/', '/user/:path*', '/auth/:path*'],
}
