import {
  Car,
  CarFiltersResponse,
  CarsResponse,
  GetCarsParams,
} from '@/types/cars';
import { cache } from 'react';
import { api } from './api';

export interface BookingFormData {
  name: string;
  email: string;
  comment: string;
}

interface BookingRequestResponse {
  message: string;
}

export async function getCars(params: GetCarsParams): Promise<CarsResponse> {
  const { data } = await api.get<CarsResponse>('/cars', {
    params,
  });

  return data;
}

export async function getCarsFilters(): Promise<CarFiltersResponse> {
  const { data } = await api.get<CarFiltersResponse>('/cars/filters');
  return data;
}

export const getCarById = cache(async (carId: string): Promise<Car> => {
  const { data } = await api.get<Car>(`/cars/${carId}`);
  return data;
});

export async function createBookingRequest(
  carId: string,
  formData: BookingFormData
): Promise<BookingRequestResponse> {
  const { data } = await api.post<BookingRequestResponse>(
    `/cars/${carId}/booking-requests`,
    formData
  );

  return data;
}
