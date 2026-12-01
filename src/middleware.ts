import { defineMiddleware } from 'astro:middleware';
import { securityMiddleware } from './middlewares/security.middleware';

export const onRequest = defineMiddleware(securityMiddleware);
