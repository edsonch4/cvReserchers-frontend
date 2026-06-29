/**
 * Server-side helpers para Instituições.
 */
import { gqlClient } from '@/lib/graphql/client';
import { GET_INSTITUTIONS } from '@/lib/graphql/queries';

export async function getInstitutions(type?: string) {
  try {
    const data = await gqlClient.request<{ institutions: { data: unknown[] } }>(
      GET_INSTITUTIONS,
      { type: type ?? null }
    );
    return data.institutions.data;
  } catch (err) {
    console.error('[getInstitutions]', err);
    return [];
  }
}
