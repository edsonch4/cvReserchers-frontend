import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Aplica a todas as rotas excepto estáticos e API
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
