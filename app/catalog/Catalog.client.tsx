'use client';

import Button from '@/components/Button/Button';
import CarList from '@/components/CarList/CarList';
import { carsQueryOptions } from '@/lib/queries/cars';
import { CarFilters } from '@/types/cars';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useState } from 'react';
import css from './Catalog.module.css';
import clsx from 'clsx';
import Filters from '@/components/Filters/Filters';

export default function CatalogClient() {
  const [filters, setFilters] = useState<CarFilters>({});

  const {
    data,
    isPending,
    isError,
    isFetching,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
    isFetchingNextPage,
  } = useInfiniteQuery({ ...carsQueryOptions(filters), refetchOnMount: false });

  const cars = data?.pages.flatMap(page => page.cars) ?? [];

  const handleSearch = (values: CarFilters) => {
    setFilters(values);
  };

  return (
    <section className={clsx(css.catalog, 'container')}>
      <Filters onSearch={handleSearch} />

      {isPending && <p>Loading cars...</p>}

      {isError && !data && (
        <div>
          <p>Failed to load cars.</p>

          <button type="button" onClick={() => refetch()}>
            Try again
          </button>
        </div>
      )}

      {data && cars.length === 0 && (
        <p>No cars found matching your criteria.</p>
      )}

      {cars.length > 0 && <CarList cars={cars} />}

      {isFetchNextPageError && (
        <p>Failed to load more cars. Please try again.</p>
      )}

      {hasNextPage && (
        <Button
          type="button"
          onClick={() => fetchNextPage()}
          className={css.loadMore}
          disabled={isFetching}
          outline
        >
          {isFetchingNextPage ? 'Loading...' : 'Load More'}
        </Button>
      )}
    </section>
  );
}
