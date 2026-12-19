import { onRequestGet as healthGet } from '../functions/api/health.js';
import { onRequestGet as syncGet, onRequestPost as syncPost } from '../functions/api/sync.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const context = { request, env, ctx };

    if (url.pathname === '/api/health') {
      if (request.method === 'GET') return healthGet(context);
      return new Response('Method Not Allowed', { status: 405 });
    }

    if (url.pathname === '/api/sync') {
      if (request.method === 'GET') return syncGet(context);
      if (request.method === 'POST') return syncPost(context);
      return new Response('Method Not Allowed', { status: 405 });
    }

    if (env && env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  }
};
