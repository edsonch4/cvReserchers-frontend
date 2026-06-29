import { GraphQLClient } from 'graphql-request';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';

/**
 * Client público — sem autenticação (conteúdo published + público).
 * Usado em Server Components para queries de leitura.
 */
export const gqlClient = new GraphQLClient(`${STRAPI_URL}/graphql`, {
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Client autenticado — injeta o JWT do utilizador.
 * Usado em Server Actions ou route handlers após login.
 */
export function getAuthClient(jwt: string) {
  return new GraphQLClient(`${STRAPI_URL}/graphql`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${jwt}`,
    },
  });
}

/**
 * Client com API Token do Strapi (para operações admin no servidor).
 * Definir STRAPI_API_TOKEN no .env.local (nunca expor ao browser).
 */
export const adminGqlClient = new GraphQLClient(`${STRAPI_URL}/graphql`, {
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${process.env.STRAPI_API_TOKEN ?? ''}`,
  },
});
