/**
 * Todas as queries GraphQL do portal.
 * Cada query é exportada individualmente para ser usada
 * no Server Component ou Server Action exato que a necessita.
 *
 * Uso:
 *   import { GET_RESEARCHERS, GET_RESEARCHER_BY_SLUG } from '@/lib/graphql/queries';
 *   const data = await gqlClient.request(GET_RESEARCHERS, { page: 1, pageSize: 12 });
 */

// ─── Fragmentos reutilizáveis ──────────────────────────────────────────────

export const RESEARCHER_CARD_FIELDS = /* GraphQL */ `
  fragment ResearcherCardFields on Researcher {
    documentId
    name
    slug
    title
    bio
    featured
    citations
    hIndex
    orcid
    scopus
    scholar
    avatar { url alternativeText }
    area { data { attributes { name slug color icon } } }
    institution { data { attributes { name acronym } } }
    publications { data { id } }
  }
`;

export const PUBLICATION_CARD_FIELDS = /* GraphQL */ `
  fragment PublicationCardFields on Publication {
    documentId
    title
    abstract
    year
    doi
    pdfUrl
    citations
    type
    keywords
    area { data { attributes { name slug } } }
    journal { data { attributes { name slug coverColor } } }
    authors { data { attributes { name slug } } }
  }
`;

export const JOURNAL_CARD_FIELDS = /* GraphQL */ `
  fragment JournalCardFields on Journal {
    documentId
    name
    slug
    issn
    eissn
    publisher
    description
    frequency
    impact
    openAccess
    coverColor
    area { data { attributes { name slug } } }
    publications { data { id } }
  }
`;

// ─── Áreas ─────────────────────────────────────────────────────────────────

export const GET_AREAS = /* GraphQL */ `
  query GetAreas {
    areas(pagination: { limit: 100 }, sort: "name:asc") {
      data {
        documentId
        attributes {
          name
          slug
          icon
          description
          color
          researchers { data { id } }
          publications { data { id } }
        }
      }
    }
  }
`;

export const GET_AREA_BY_SLUG = /* GraphQL */ `
  query GetAreaBySlug($slug: String!) {
    areas(filters: { slug: { eq: $slug } }) {
      data {
        documentId
        attributes {
          name
          slug
          icon
          description
          color
          researchers(pagination: { limit: 6 }, sort: "citations:desc") {
            data {
              documentId
              attributes {
                name
                slug
                title
                avatar { url }
                institution { data { attributes { name acronym } } }
              }
            }
          }
          publications(pagination: { limit: 4 }, sort: "year:desc") {
            data {
              documentId
              attributes {
                title
                year
                citations
                journal { data { attributes { name } } }
              }
            }
          }
        }
      }
    }
  }
`;

// ─── Investigadores ────────────────────────────────────────────────────────

export const GET_RESEARCHERS = /* GraphQL */ `
  query GetResearchers($page: Int, $pageSize: Int, $area: String, $featured: Boolean) {
    researchers(
      pagination: { page: $page, pageSize: $pageSize }
      filters: {
        area: { slug: { eq: $area } }
        featured: { eq: $featured }
        publishedAt: { notNull: true }
      }
      sort: "citations:desc"
    ) {
      data {
        documentId
        attributes {
          name
          slug
          title
          bio
          featured
          citations
          hIndex
          orcid
          scopus
          scholar
          avatar { url alternativeText }
          area { data { attributes { name slug color } } }
          institution { data { attributes { name acronym } } }
          publications { data { id } }
        }
      }
      meta {
        pagination { page pageSize pageCount total }
      }
    }
  }
`;

export const GET_FEATURED_RESEARCHERS = /* GraphQL */ `
  query GetFeaturedResearchers {
    researchers(
      filters: { featured: { eq: true }, publishedAt: { notNull: true } }
      pagination: { limit: 4 }
      sort: "citations:desc"
    ) {
      data {
        documentId
        attributes {
          name
          slug
          title
          bio
          citations
          hIndex
          orcid
          scopus
          scholar
          avatar { url alternativeText }
          area { data { attributes { name slug } } }
          institution { data { attributes { name acronym } } }
          publications { data { id } }
        }
      }
    }
  }
`;

export const GET_RESEARCHER_BY_SLUG = /* GraphQL */ `
  query GetResearcherBySlug($slug: String!) {
    researchers(filters: { slug: { eq: $slug } }) {
      data {
        documentId
        attributes {
          name
          slug
          title
          bio
          email
          country
          citations
          hIndex
          orcid
          scopus
          scholar
          extraAreas
          avatar { url alternativeText }
          area { data { attributes { name slug color icon } } }
          institution { data { attributes { name acronym city island } } }
          publications(sort: "year:desc", pagination: { limit: 10 }) {
            data {
              documentId
              attributes {
                title
                year
                doi
                citations
                type
                journal { data { attributes { name slug } } }
              }
            }
          }
        }
      }
    }
  }
`;

// ─── Publicações ───────────────────────────────────────────────────────────

export const GET_PUBLICATIONS = /* GraphQL */ `
  query GetPublications(
    $page: Int
    $pageSize: Int
    $area: String
    $type: String
    $yearGte: String
    $yearLte: String
    $search: String
  ) {
    publications(
      pagination: { page: $page, pageSize: $pageSize }
      filters: {
        area: { slug: { eq: $area } }
        type: { eq: $type }
        year: { gte: $yearGte, lte: $yearLte }
        or: [
          { title: { containsi: $search } }
          { abstract: { containsi: $search } }
        ]
        publishedAt: { notNull: true }
      }
      sort: "year:desc"
    ) {
      data {
        documentId
        attributes {
          title
          abstract
          year
          doi
          pdfUrl
          citations
          type
          keywords
          area { data { attributes { name slug } } }
          journal { data { attributes { name slug coverColor } } }
          authors { data { attributes { name slug } } }
        }
      }
      meta {
        pagination { page pageSize pageCount total }
      }
    }
  }
`;

export const GET_RECENT_PUBLICATIONS = /* GraphQL */ `
  query GetRecentPublications {
    publications(
      pagination: { limit: 4 }
      sort: ["year:desc", "createdAt:desc"]
      filters: { publishedAt: { notNull: true } }
    ) {
      data {
        documentId
        attributes {
          title
          abstract
          year
          citations
          type
          keywords
          area { data { attributes { name } } }
          journal { data { attributes { name slug } } }
          authors { data { attributes { name slug } } }
        }
      }
    }
  }
`;

export const GET_PUBLICATION_BY_ID = /* GraphQL */ `
  query GetPublicationById($documentId: ID!) {
    publication(documentId: $documentId) {
      documentId
      title
      abstract
      year
      doi
      pdfUrl
      citations
      type
      keywords
      area { data { attributes { name slug } } }
      journal { data { attributes { name slug coverColor issn } } }
      authors {
        data {
          documentId
          attributes { name slug avatar { url } }
        }
      }
    }
  }
`;

// ─── Revistas ──────────────────────────────────────────────────────────────

export const GET_JOURNALS = /* GraphQL */ `
  query GetJournals($area: String) {
    journals(
      filters: {
        area: { slug: { eq: $area } }
        publishedAt: { notNull: true }
      }
      sort: "impact:desc"
      pagination: { limit: 50 }
    ) {
      data {
        documentId
        attributes {
          name
          slug
          issn
          eissn
          publisher
          description
          frequency
          impact
          openAccess
          coverColor
          area { data { attributes { name slug } } }
          publications { data { id } }
        }
      }
    }
  }
`;

export const GET_JOURNAL_BY_SLUG = /* GraphQL */ `
  query GetJournalBySlug($slug: String!) {
    journals(filters: { slug: { eq: $slug } }) {
      data {
        documentId
        attributes {
          name
          slug
          issn
          eissn
          publisher
          description
          frequency
          impact
          openAccess
          coverColor
          area { data { attributes { name slug } } }
          publications(
            sort: "year:desc"
            pagination: { limit: 20 }
          ) {
            data {
              documentId
              attributes {
                title
                year
                citations
                authors { data { attributes { name slug } } }
              }
            }
          }
        }
      }
    }
  }
`;

// ─── Instituições ──────────────────────────────────────────────────────────

export const GET_INSTITUTIONS = /* GraphQL */ `
  query GetInstitutions($type: String) {
    institutions(
      filters: {
        type: { eq: $type }
        publishedAt: { notNull: true }
      }
      sort: "name:asc"
      pagination: { limit: 50 }
    ) {
      data {
        documentId
        attributes {
          name
          slug
          acronym
          type
          city
          island
          founded
          website
          description
          researchers { data { id } }
        }
      }
    }
  }
`;

// ─── Pesquisa Global ───────────────────────────────────────────────────────

export const SEARCH_ALL = /* GraphQL */ `
  query SearchAll($query: String!) {
    researchers(
      filters: {
        or: [
          { name: { containsi: $query } }
          { bio: { containsi: $query } }
        ]
        publishedAt: { notNull: true }
      }
      pagination: { limit: 6 }
    ) {
      data {
        documentId
        attributes {
          name
          slug
          title
          avatar { url }
          area { data { attributes { name } } }
          institution { data { attributes { acronym } } }
        }
      }
    }
    publications(
      filters: {
        or: [
          { title: { containsi: $query } }
          { abstract: { containsi: $query } }
        ]
        publishedAt: { notNull: true }
      }
      pagination: { limit: 6 }
    ) {
      data {
        documentId
        attributes {
          title
          year
          citations
          journal { data { attributes { name } } }
          authors { data { attributes { name } } }
        }
      }
    }
    journals(
      filters: {
        or: [
          { name: { containsi: $query } }
          { description: { containsi: $query } }
        ]
        publishedAt: { notNull: true }
      }
      pagination: { limit: 4 }
    ) {
      data {
        documentId
        attributes {
          name
          slug
          impact
          coverColor
          area { data { attributes { name } } }
        }
      }
    }
  }
`;

// ─── Homepage stats ────────────────────────────────────────────────────────

export const GET_HOMEPAGE_STATS = /* GraphQL */ `
  query GetHomepageStats {
    researchers_connection { aggregate { count } }
    publications_connection { aggregate { count } }
    institutions_connection { aggregate { count } }
    journals_connection     { aggregate { count } }
    areas_connection        { aggregate { count } }
  }
`;

// ─── Hero Banners (Slideshow da Homepage) ─────────────────────────────────

export const GET_HERO_BANNERS = /* GraphQL */ `
  query GetHeroBanners {
    heroBanners(
      filters: { active: { eq: true }, publishedAt: { notNull: true } }
      sort: "order:asc"
      pagination: { limit: 6 }
    ) {
      data {
        documentId
        attributes {
          title
          description
          label
          labelColor
          ctaText
          backgroundColorFallback
          backgroundImage {
            data {
              attributes {
                url
                alternativeText
                width
                height
              }
            }
          }
          publication {
            data {
              documentId
              attributes {
                title
                area { data { attributes { name slug } } }
                authors { data { attributes { name slug } } }
                year
                citations
              }
            }
          }
        }
      }
    }
  }
`;

// ─── Perfil do utilizador autenticado ─────────────────────────────────────

export const GET_MY_RESEARCHER_PROFILE = /* GraphQL */ `
  query GetMyResearcherProfile {
    researchers(
      filters: { user: { id: { notNull: true } } }
      pagination: { limit: 1 }
    ) {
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
          avatar { url }
          area { data { attributes { name slug } } }
          institution { data { attributes { name acronym } } }
          publications(sort: "year:desc") {
            data {
              documentId
              attributes { title year citations }
            }
          }
        }
      }
    }
  }
`;
