/**
 * Server-side helpers para Áreas Científicas.
 */
import { gqlClient } from '@/lib/graphql/client';
import { GET_AREAS, GET_AREA_BY_SLUG } from '@/lib/graphql/queries';

export async function getAreas() {
  try {
    const data = await gqlClient.request<{ areas: { data: unknown[] } }>(GET_AREAS);
    return data.areas.data;
  } catch (err) {
    console.error('[getAreas]', err);
    return [];
  }
}

export async function getAreaBySlug(slug: string) {
  try {
    const data = await gqlClient.request<{ areas: { data: unknown[] } }>(
      GET_AREA_BY_SLUG,
      { slug }
    );
    return data.areas.data[0] ?? null;
  } catch (err) {
    console.error('[getAreaBySlug]', err);
    return null;
  }
}
