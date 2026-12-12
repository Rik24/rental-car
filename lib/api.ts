import axios from 'axios';
import type {
  BookingData,
  BookingResponse,
  Car,
  CarFilterResponse,
  CarFilters,
  CarsResponse,
} from '@/types/car';

const CARS_PER_PAGE = 12;

const carsApi = axios.create({
  baseURL: 'https://car-rental-api.goit.study',
});

export async function fetchCars(
  page: number,
  filters: CarFilters
): Promise<CarsResponse> {
  const { data } = await carsApi.get<CarsResponse>('/cars', {
    params: {
      page,
      perPage: CARS_PER_PAGE,
      brand: filters.brand || undefined,
      price: filters.price || undefined,
      minMileage: filters.minMileage || undefined,
      maxMileage: filters.maxMileage || undefined,
    },
  });
  return data;
}

export async function fetchFilters(): Promise<CarFilterResponse> {
  const { data } = await carsApi.get<CarFilterResponse>('/cars/filters');
  return data;
}

export async function fetchCarById(id: string): Promise<Car> {
  const { data } = await carsApi.get<Car>(`/cars/${id}`);
  return data;
}

export async function createBooking(
  carId: string,
  bookingData: BookingData
): Promise<BookingResponse> {
  const { data } = await carsApi.post<BookingResponse>(
    `/cars/${carId}/booking-requests`,
    bookingData
  );
  return data;
}
