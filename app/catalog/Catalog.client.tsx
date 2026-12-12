'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import CarList from '@/components/CarList/CarList';
import Loader from '@/components/Loader/Loader';
import LoadMoreButton from '@/components/LoadMoreButton/LoadMoreButton';
import { carsQueryOptions } from '@/lib/carsQueryOptions';
import { EMPTY_FILTERS } from '@/lib/constants';
import css from './Catalog.module.css';

export default function CatalogClient() {
  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    ...carsQueryOptions(EMPTY_FILTERS),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  const cars = data?.pages.flatMap(page => page.cars) ?? [];
  const isPending = isLoading || isFetchingNextPage;

  return (
    <main className={css.main}>
      <h1 className="visually-hidden">Car catalog</h1>

      {cars.length > 0 && (
        <div className={`${css.list} ${isPending ? css.faded : ''}`}>
          <CarList cars={cars} />
        </div>
      )}

      {isPending && <Loader />}

      {isError && (
        <p className={css.error} role="alert">
          Could not load cars. Please try again.
        </p>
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
