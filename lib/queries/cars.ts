import { CarFilters } from '@/types/cars';
import { infiniteQueryOptions } from '@tanstack/react-query';
import { getCars } from '../api/cars';

const CARS_PER_PAGE = 12;

export function carsQueryOptions(filters: CarFilters) {
  return infiniteQueryOptions({
    queryKey: ['cars', filters],
    queryFn: ({ pageParam }) =>
      getCars({
        ...filters,
        page: pageParam,
        perPage: CARS_PER_PAGE,
      }),
    initialPageParam: 1,
    getNextPageParam: lastPage =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    staleTime: 60_000,
  });
}
