'use client';

import { useState } from 'react';
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import CarList from '@/components/CarList/CarList';
import Filters from '@/components/Filters/Filters';
import Loader from '@/components/Loader/Loader';
import LoadMoreButton from '@/components/LoadMoreButton/LoadMoreButton';
import NoCarsFound from '@/components/NoCarsFound/NoCarsFound';
import { carsQueryOptions } from '@/lib/carsQueryOptions';
import { EMPTY_FILTERS } from '@/lib/constants';
import css from './Catalog.module.css';

export default function CatalogClient() {
  const [formValues, setFormValues] = useState(EMPTY_FILTERS);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const {
    data,
    isLoading,
    isPlaceholderData,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery({
    ...carsQueryOptions(filters),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  const cars = data?.pages.flatMap(page => page.cars) ?? [];
  const isPending = isLoading || isPlaceholderData || isFetchingNextPage;
  const isEmpty = !isPending && !isError && cars.length === 0;

  const handleReset = () => {
    setFormValues(EMPTY_FILTERS);
    setFilters(EMPTY_FILTERS);
  };

  return (
    <main className={css.main}>
      <h1 className="visually-hidden">Car catalog</h1>

      <Filters
        values={formValues}
        onChange={setFormValues}
        onSubmit={() => setFilters(formValues)}
        onReset={handleReset}
      />

      {cars.length > 0 && (
        <div className={`${css.list} ${isPending ? css.faded : ''}`}>
          <CarList cars={cars} />
        </div>
      )}

      {isPending && <Loader />}

      {isEmpty && <NoCarsFound onReset={handleReset} />}

      {isError && (
        <div className={css.error} role="alert">
          <p>Could not load cars. Please try again.</p>
          {cars.length === 0 && (
            <button
              type="button"
              className="button button-outline"
              onClick={() => refetch()}
            >
              Try again
            </button>
          )}
        </div>
      )}

      {hasNextPage && (
        <LoadMoreButton
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        />
      )}
    </main>
  );
}
