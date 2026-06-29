/**
 * Server-side helpers para Publicações.
 */
import { gqlClient } from '@/lib/graphql/client';
import {
  GET_PUBLICATIONS,
  GET_RECENT_PUBLICATIONS,
  GET_PUBLICATION_BY_ID,
} from '@/lib/graphql/queries';

export type PublicationFilters = {
  page?: number;
  pageSize?: number;
  area?: string;
  type?: string;
  yearGte?: string;
  yearLte?: string;
  search?: string;
};

export async function getPublications(filters: PublicationFilters = {}) {
  const { page = 1, pageSize = 10, area, type, yearGte, yearLte, search } = filters;
  try {
    const data = await gqlClient.request<{ publications: { data: unknown[]; meta: unknown } }>(
      GET_PUBLICATIONS,
      { page, pageSize, area: area ?? null, type: type ?? null, yearGte: yearGte ?? null, yearLte: yearLte ?? null, search: search ?? null }
    );
    return data.publications;
  } catch (err) {
    console.error('[getPublications]', err);
    return { data: [], meta: { pagination: { page: 1, pageSize, pageCount: 0, total: 0 } } };
  }
}

export async function getRecentPublications() {
  try {
    const data = await gqlClient.request<{ publications: { data: unknown[] } }>(
      GET_RECENT_PUBLICATIONS
    );
    return data.publications.data;
  } catch (err) {
    console.error('[getRecentPublications]', err);
    return [];
  }
}

export async function getPublicationById(documentId: string) {
  try {
    const data = await gqlClient.request<{ publication: unknown }>(
      GET_PUBLICATION_BY_ID,
      { documentId }
    );
    return data.publication ?? null;
  } catch (err) {
    console.error('[getPublicationById]', err);
    return null;
  }
}
