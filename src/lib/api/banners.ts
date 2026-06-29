/**
 * Server-side helper para Hero Banners.
 * Retorna os banners activos ordenados por `order`.
 * Em caso de falha (Strapi offline) retorna fallback de mock para desenvolvimento.
 */
import { gqlClient } from '@/lib/graphql/client';
import { GET_HERO_BANNERS } from '@/lib/graphql/queries';

export type HeroBanner = {
  documentId: string;
  title: string;
  description: string;
  label?: string;
  labelColor?: 'amber' | 'teal' | 'navy' | 'white';
  ctaText: string;
  backgroundColorFallback: string;
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
  publicationId?: string;
  publicationTitle?: string;
  publicationArea?: string;
  publicationYear?: string;
  authors?: string[];
};

const FALLBACK_BANNERS: HeroBanner[] = [
  {
    documentId: 'fallback-1',
    title: 'Prevalência da Malária em Cabo Verde: Estudo Epidemiológico 2018–2023',
    description:
      'Os resultados demonstram uma redução de 78% nos casos confirmados, atribuível às intervenções de saúde pública implementadas nas ilhas de maior risco.',
    label: 'Destaque da Semana',
    labelColor: 'amber',
    ctaText: 'Ler Publicação',
    backgroundColorFallback: '#0a7c73',
    publicationId: 'pub-1',
    publicationArea: 'Ciências da Saúde',
    publicationYear: '2023',
    authors: ['Ana Paula Lima', 'João Correia'],
  },
  {
    documentId: 'fallback-2',
    title: 'Integração de Energias Renováveis em Sistemas Insulares: O Caso de Santiago',
    description:
      'Arquitectura híbrida solar-eólica que permite atingir 80% de penetração de renováveis mantendo a estabilidade da rede eléctrica da ilha.',
    label: 'Engenharia',
    labelColor: 'teal',
    ctaText: 'Ver Artigo',
    backgroundColorFallback: '#1B3F7A',
    publicationId: 'pub-2',
    publicationArea: 'Engenharia',
    publicationYear: '2023',
    authors: ['Carlos Silva', 'Pedro Tavares'],
  },
  {
    documentId: 'fallback-3',
    title: 'Biodiversidade Marinha no Arquipélago de Cabo Verde: Inventário e Ameaças',
    description:
      '847 espécies documentadas, 23 endémicas. O estudo mapeia as principais ameaças e propõe medidas de conservação urgentes para o Atlântico Médio.',
    label: 'Ciências do Mar',
    labelColor: 'teal',
    ctaText: 'Explorar Estudo',
    backgroundColorFallback: '#0369a1',
    publicationId: 'pub-5',
    publicationArea: 'Ciências do Mar',
    publicationYear: '2023',
    authors: ['Fátima Rocha', 'Miguel Lopes'],
  },
];

export async function getHeroBanners(): Promise<HeroBanner[]> {
  try {
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';

    const data = await gqlClient.request<{
      heroBanners: {
        data: Array<{
          documentId: string;
          attributes: {
            title: string;
            description: string;
            label?: string;
            labelColor?: 'amber' | 'teal' | 'navy' | 'white';
            ctaText: string;
            backgroundColorFallback: string;
            backgroundImage?: {
              data?: {
                attributes: { url: string; alternativeText?: string };
              };
            };
            publication?: {
              data?: {
                documentId: string;
                attributes: {
                  title: string;
                  year?: string;
                  area?: { data?: { attributes: { name: string; slug: string } } };
                  authors?: { data: Array<{ attributes: { name: string } }> };
                };
              };
            };
          };
        }>;
      };
    }>(GET_HERO_BANNERS);

    return data.heroBanners.data.map((item) => {
      const a = item.attributes;
      const imgUrl = a.backgroundImage?.data?.attributes?.url;
      const pub = a.publication?.data;

      return {
        documentId: item.documentId,
        title: a.title,
        description: a.description,
        label: a.label,
        labelColor: a.labelColor,
        ctaText: a.ctaText ?? 'Ler Publicação',
        backgroundColorFallback: a.backgroundColorFallback ?? '#1B3F7A',
        backgroundImageUrl: imgUrl ? (imgUrl.startsWith('http') ? imgUrl : `${strapiUrl}${imgUrl}`) : undefined,
        backgroundImageAlt: a.backgroundImage?.data?.attributes?.alternativeText,
        publicationId: pub?.documentId,
        publicationTitle: pub?.attributes?.title,
        publicationArea: pub?.attributes?.area?.data?.attributes?.name,
        publicationYear: pub?.attributes?.year,
        authors: pub?.attributes?.authors?.data?.map((au) => au.attributes.name),
      };
    });
  } catch {
    // Strapi offline — usar mock para desenvolvimento
    return FALLBACK_BANNERS;
  }
}
