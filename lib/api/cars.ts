import { CarFiltersResponse, CarsResponse, GetCarsParams } from '@/types/cars';
import { api } from './api';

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
