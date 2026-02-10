import { Hono } from 'hono';
import { healthRoute } from './health.route';

export const routes = new Hono();

routes.route('/health', healthRoute);
