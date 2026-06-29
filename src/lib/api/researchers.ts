/**
 * Server-side helpers para Investigadores.
 * Usar apenas em Server Components ou Server Actions.
 */
import { gqlClient, adminGqlClient } from '@/lib/graphql/client';
import {
  GET_RESEARCHERS,
  GET_FEATURED_RESEARCHERS,
  GET_RESEARCHER_BY_SLUG,
  GET_MY_RESEARCHER_PROFILE,
} from '@/lib/graphql/queries';

export type ResearcherFilters = {
  page?: number;
  pageSize?: number;
  area?: string;
  featured?: boolean;
};

export async function getResearchers(filters: ResearcherFilters = {}) {
  const { page = 1, pageSize = 12, area, featured } = filters;
  try {
    const data = await gqlClient.request<{ researchers: { data: unknown[]; meta: unknown } }>(
      GET_RESEARCHERS,
      { page, pageSize, area: area ?? null, featured: featured ?? null }
    );
    return data.researchers;
  } catch (err) {
    console.error('[getResearchers]', err);
    return { data: [], meta: { pagination: { page: 1, pageSize, pageCount: 0, total: 0 } } };
  }
}

export async function getFeaturedResearchers() {
  try {
    const data = await gqlClient.request<{ researchers: { data: unknown[] } }>(
      GET_FEATURED_RESEARCHERS
    );
    return data.researchers.data;
  } catch (err) {
    console.error('[getFeaturedResearchers]', err);
    return [];
  }
}

export async function getResearcherBySlug(slug: string) {
  try {
    const data = await gqlClient.request<{ researchers: { data: unknown[] } }>(
      GET_RESEARCHER_BY_SLUG,
      { slug }
    );
    return data.researchers.data[0] ?? null;
  } catch (err) {
    console.error('[getResearcherBySlug]', err);
    return null;
  }
}

export async function getMyProfile(jwt: string) {
  const { getAuthClient } = await import('@/lib/graphql/client');
  try {
    const data = await getAuthClient(jwt).request<{ researchers: { data: unknown[] } }>(
      GET_MY_RESEARCHER_PROFILE
    );
    return data.researchers.data[0] ?? null;
  } catch (err) {
    console.error('[getMyProfile]', err);
    return null;
  }
}
