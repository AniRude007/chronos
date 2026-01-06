import { z } from 'zod';
import { insertEntrySchema, entries } from './schema';

// Since we are using LocalStorage for this MVP, the API routes are minimal 
// or placeholders, but we define the contract for consistency.
export const api = {
  entries: {
    list: {
      method: 'GET' as const,
      path: '/api/entries',
      responses: {
        200: z.array(z.custom<typeof entries.$inferSelect>()),
      },
    },
    sync: {
      method: 'POST' as const,
      path: '/api/sync',
      input: z.array(insertEntrySchema),
      responses: {
        200: z.object({ synced: z.number() }),
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
