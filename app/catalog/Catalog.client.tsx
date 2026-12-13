'use client';

import Button from '@/components/Button/Button';
import CarList from '@/components/CarList/CarList';
import { carsQueryOptions } from '@/lib/queries/cars';
import { CarFilters } from '@/types/cars';
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import css from './Catalog.module.css';
import clsx from 'clsx';
import Filters from '@/components/Filters/Filters';
import NoCarsFound from '@/components/NoCarsFound/NoCarsFound';
import Loader from '@/components/Loader/Loader';
import { getErrorMessage } from '@/lib/api/api';

export default function CatalogClient() {
  const [filters, setFilters] = useState<CarFilters>({});
  const [filtersResetKey, setFiltersResetKey] = useState(0);

  const {
    data,
    error,
    isPending,
    isError,
    isSuccess,
    isFetching,
    isPlaceholderData,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    ...carsQueryOptions(filters),
    refetchOnMount: false,
    placeholderData: keepPreviousData,
  });

  const cars = data?.pages.flatMap(page => page.cars) ?? [];

  useEffect(() => {
    if (isError) {
      toast.error(getErrorMessage(error, 'Failed to load cars.'), {
        id: 'cars-error',
      });
    }
  }, [error, isError]);

  const isFiltering = isFetching && isPlaceholderData;

  const isLoading = isPending || isFiltering || isFetchingNextPage;

  const handleSearch = (values: CarFilters) => {
    setFilters(values);
  };

  const handleReset = () => {
    setFilters({});
    setFiltersResetKey(key => key + 1);
  };

  return (
    <section className={clsx(css.catalog, 'container')}>
      <Filters onSearch={handleSearch} resetKey={filtersResetKey} />

      <div className={css.listWrapper} aria-busy={isPending || isFiltering}>
        {cars.length > 0 && <CarList cars={cars} />}

        {isSuccess && !isFiltering && cars.length === 0 && (
          <NoCarsFound onReset={handleReset} />
        )}

        {isLoading && <Loader />}
      </div>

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
