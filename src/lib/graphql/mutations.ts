/**
 * Todas as mutations GraphQL do portal.
 * As mutations de autenticação usam o plugin Users & Permissions do Strapi.
 *
 * Uso:
 *   import { LOGIN, REGISTER_USER } from '@/lib/graphql/mutations';
 *   import { gqlClient, getAuthClient } from '@/lib/graphql/client';
 *   const { login } = await gqlClient.request(LOGIN, { identifier, password });
 */

// ─── Autenticação (Strapi Users & Permissions) ─────────────────────────────

export const LOGIN = /* GraphQL */ `
  mutation Login($identifier: String!, $password: String!) {
    login(input: { identifier: $identifier, password: $password }) {
      jwt
      user {
        id
        username
        email
        confirmed
        blocked
      }
    }
  }
`;

export const REGISTER_USER = /* GraphQL */ `
  mutation RegisterUser($username: String!, $email: String!, $password: String!) {
    register(input: { username: $username, email: $email, password: $password }) {
      jwt
      user {
        id
        username
        email
        confirmed
      }
    }
  }
`;

export const FORGOT_PASSWORD = /* GraphQL */ `
  mutation ForgotPassword($email: String!) {
    forgotPassword(email: $email) {
      ok
    }
  }
`;

export const RESET_PASSWORD = /* GraphQL */ `
  mutation ResetPassword($password: String!, $passwordConfirmation: String!, $code: String!) {
    resetPassword(
      password: $password
      passwordConfirmation: $passwordConfirmation
      code: $code
    ) {
      jwt
      user { id email username }
    }
  }
`;

// ─── Perfil do Investigador ────────────────────────────────────────────────

export const CREATE_RESEARCHER = /* GraphQL */ `
  mutation CreateResearcher($data: ResearcherInput!) {
    createResearcher(data: $data) {
      data {
        documentId
        attributes {
          name
          slug
          title
          bio
          email
        }
      }
    }
  }
`;

export const UPDATE_RESEARCHER = /* GraphQL */ `
  mutation UpdateResearcher($documentId: ID!, $data: ResearcherInput!) {
    updateResearcher(documentId: $documentId, data: $data) {
      data {
        documentId
        attributes {
          name
          slug
          title
          bio
          email
          orcid
          scopus
          scholar
          citations
          hIndex
        }
      }
    }
  }
`;

// ─── Publicações ───────────────────────────────────────────────────────────

export const CREATE_PUBLICATION = /* GraphQL */ `
  mutation CreatePublication($data: PublicationInput!) {
    createPublication(data: $data) {
      data {
        documentId
        attributes {
          title
          year
          doi
          type
          citations
        }
      }
    }
  }
`;

export const UPDATE_PUBLICATION = /* GraphQL */ `
  mutation UpdatePublication($documentId: ID!, $data: PublicationInput!) {
    updatePublication(documentId: $documentId, data: $data) {
      data {
        documentId
        attributes {
          title
          year
          doi
          citations
        }
      }
    }
  }
`;

export const DELETE_PUBLICATION = /* GraphQL */ `
  mutation DeletePublication($documentId: ID!) {
    deletePublication(documentId: $documentId) {
      data { documentId }
    }
  }
`;
