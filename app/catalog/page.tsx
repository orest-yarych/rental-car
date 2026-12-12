import { carsQueryOptions } from '@/lib/queries/cars';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import CatalogClient from './Catalog.client';
import { getCarsFilters } from '@/lib/api/cars';

export default async function Catalog() {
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
