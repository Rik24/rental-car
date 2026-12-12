import type { Metadata } from 'next';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchFilters } from '@/lib/api';
import { carsQueryOptions } from '@/lib/carsQueryOptions';
import { EMPTY_FILTERS } from '@/lib/constants';
import CatalogClient from './Catalog.client';

export const metadata: Metadata = {
  title: 'Catalog',
  description:
    'Browse rental cars by brand, price and mileage and pick the right one for your trip',
};

export const revalidate = 3600;

export default async function CatalogPage() {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchInfiniteQuery(carsQueryOptions(EMPTY_FILTERS)),
    queryClient.prefetchQuery({
      queryKey: ['filters'],
      queryFn: fetchFilters,
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CatalogClient />
    </HydrationBoundary>
  );
}
