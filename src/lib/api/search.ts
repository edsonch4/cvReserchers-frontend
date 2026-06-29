/**
 * Server-side helper para pesquisa global.
 */
import { gqlClient } from '@/lib/graphql/client';
import { SEARCH_ALL } from '@/lib/graphql/queries';

export async function searchAll(query: string) {
  if (!query.trim()) return { researchers: [], publications: [], journals: [] };
  try {
    const data = await gqlClient.request<{
      researchers: { data: unknown[] };
      publications: { data: unknown[] };
      journals: { data: unknown[] };
    }>(SEARCH_ALL, { query });
    return {
      researchers: data.researchers.data,
      publications: data.publications.data,
      journals: data.journals.data,
    };
  } catch (err) {
    console.error('[searchAll]', err);
    return { researchers: [], publications: [], journals: [] };
  }
}
