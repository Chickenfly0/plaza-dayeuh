import CatalogClient from './catalog-client';

export default function CatalogPage({ searchParams }) {
  return <CatalogClient initialSearchParams={searchParams} />;
}
