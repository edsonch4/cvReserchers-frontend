/**
 * Server-side helpers para Revistas.
 */
import { gqlClient } from '@/lib/graphql/client';
import { GET_JOURNALS, GET_JOURNAL_BY_SLUG } from '@/lib/graphql/queries';

export async function getJournals(area?: string) {
  try {
    const data = await gqlClient.request<{ journals: { data: unknown[] } }>(
      GET_JOURNALS,
      { area: area ?? null }
    );
    return data.journals.data;
  } catch (err) {
    console.error('[getJournals]', err);
    return [];
  }
}

export async function getJournalBySlug(slug: string) {
  try {
    const data = await gqlClient.request<{ journals: { data: unknown[] } }>(
      GET_JOURNAL_BY_SLUG,
      { slug }
    );
    return data.journals.data[0] ?? null;
  } catch (err) {
    console.error('[getJournalBySlug]', err);
    return null;
  }
}
