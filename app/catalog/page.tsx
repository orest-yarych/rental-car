import type { Metadata } from 'next';
import { carsQueryOptions } from '@/lib/queries/cars';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import CatalogClient from './Catalog.client';
import { getCarsFilters } from '@/lib/api/cars';

export const metadata: Metadata = {
  title: 'Car Catalog | RentalCar',
  description:
    'Browse available rental cars and find the right vehicle for your next journey.',
};

export default async function CatalogPage() {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchInfiniteQuery(carsQueryOptions({})),

    queryClient.prefetchQuery({
      queryKey: ['carsFilters'],
      queryFn: getCarsFilters,
      staleTime: Infinity,
    }),
  ]);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CatalogClient />
    </HydrationBoundary>
  );
}
