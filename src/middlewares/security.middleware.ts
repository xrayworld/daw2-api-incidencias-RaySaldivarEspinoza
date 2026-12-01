import type { APIContext, MiddlewareNext } from 'astro';
import { INCIDENTS_BASE_PATH } from '../routes/incident.routes';
import { buildJsonResponse, formatTimestamp } from '../utils/helpers.util';

const API_SECRET_KEY = 'incidents-secret-2026';

export async function securityMiddleware(
  context: APIContext,
  next: MiddlewareNext
): Promise<Response> {
  const pathname = context.url.pathname;
  const method = context.request.method;

  if (pathname.startsWith(INCIDENTS_BASE_PATH)) {
    console.log('[' + formatTimestamp() + '] ' + method + ' ' + pathname);

    const requiresAuth =
      method === 'POST' || method === 'PUT' || method === 'DELETE';

    if (requiresAuth) {
      const providedKey = context.request.headers.get('x-api-key');
      if (providedKey !== API_SECRET_KEY) {
        return buildJsonResponse(401, {
          method: method,
          path: pathname,
          message: '401 Unauthorized: Missing or invalid x-api-key header.'
        });
      }
    }
  }

  const response = await next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  return response;
}
