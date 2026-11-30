import xior from 'xior';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { PAGE_TABS_MAP } from './config/navigation';
import { canAccess } from './lib/access';
import { decrypt, encrypt, sessionOptions } from './lib/session';
import { accessTokenOptions, refreshTokenOptions } from './lib/tokens';
import { Tokens } from './types/tokens';

export async function proxy(request: NextRequest) {
  let response = NextResponse.next();
  const sessionCookie = request.cookies.get('session')?.value;
  const accessCookie = request.cookies.get('access')?.value;
  const refreshCookie = request.cookies.get('refresh')?.value;
  let session = sessionCookie ? await decrypt(sessionCookie) : null;
  if (!accessCookie && refreshCookie) {
    try {
      const res = await xior.post<Tokens>('/auth/refresh', null, {
        baseURL: process.env.API_URL,
        headers: { Authorization: `Bearer ${refreshCookie}` },
      });
      session = { user: res.data.user };
      const payload = await encrypt(session);
      request.cookies.set('session', payload);
      request.cookies.set('access', res.data.access);
      request.cookies.set('refresh', res.data.refresh);
      response = NextResponse.next({ request });
      response.cookies.set('session', payload, sessionOptions);
      response.cookies.set('access', res.data.access, accessTokenOptions);
      response.cookies.set('refresh', res.data.refresh, refreshTokenOptions);
    } catch (error) {
      session = null;
      request.cookies.delete('session');
      request.cookies.delete('access');
      request.cookies.delete('refresh');
      response = NextResponse.next({ request });
    }
  }
  const pathname = request.nextUrl.pathname;
  const page = pathname.split('/')[1];
  const tab = pathname.split('/')[2] ?? 'main';
  for (const [pageKey, pageValue] of Object.entries(PAGE_TABS_MAP)) {
    for (const [tabKey, tabValue] of Object.entries(pageValue)) {
      if (pageKey === page && tabKey === tab) {
        const isPublic = 'public' in tabValue;
        const roles = 'roles' in tabValue ? tabValue.roles : [];
        if (!canAccess(isPublic, roles, session?.user.roles)) {
          const result = NextResponse.redirect(new URL('/', request.url));
          response.cookies
            .getAll()
            .forEach((cookie) => result.cookies.set(cookie));
          return result;
        }
      }
    }
  }
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api/users/[0-9]+/select|.*\\.(?:png|mp3)$).*)',
  ],
};
