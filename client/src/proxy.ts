import xior from 'xior';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { accessTokenOptions, refreshTokenOptions } from './lib/tokens';
import { Tokens } from './types/tokens';

export async function proxy(request: NextRequest) {
  let response = NextResponse.next();
  const accessCookie = request.cookies.get('access')?.value;
  const refreshCookie = request.cookies.get('refresh')?.value;
  if (!accessCookie && refreshCookie) {
    try {
      const res = await xior.post<Tokens>('/auth/refresh', null, {
        baseURL: process.env.API_URL,
        headers: { Authorization: `Bearer ${refreshCookie}` },
      });
      request.cookies.set('access', res.data.access);
      request.cookies.set('refresh', res.data.refresh);
      response = NextResponse.next({ request });
      response.cookies.set('access', res.data.access, accessTokenOptions);
      response.cookies.set('refresh', res.data.refresh, refreshTokenOptions);
    } catch (error) {
      request.cookies.delete('access');
      request.cookies.delete('refresh');
      response = NextResponse.next({ request });
    }
  }
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)'],
};
