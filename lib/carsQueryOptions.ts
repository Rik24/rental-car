import { infiniteQueryOptions } from '@tanstack/react-query';
import type { CarFilters } from '@/types/car';
import { fetchCars } from './api';

export function carsQueryOptions(filters: CarFilters) {
  return infiniteQueryOptions({
    queryKey: ['cars', filters],
    queryFn: ({ pageParam }) => fetchCars(pageParam, filters),
    initialPageParam: 1,
    getNextPageParam: lastPage =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });
}
