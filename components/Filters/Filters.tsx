'use client';

import { Formik, Form, Field } from 'formik';
import type { FormikHelpers } from 'formik';
import { useQuery } from '@tanstack/react-query';
import Select from 'react-select';
import type { ChangeEvent } from 'react';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

import Button from '@/components/Button/Button';
import { getErrorMessage } from '@/lib/api/api';

import css from './Filters.module.css';
import { getCarsFilters } from '@/lib/api/cars';
import { CarFilters } from '@/types/cars';

interface FiltersProps {
  onSearch: (filters: CarFilters) => void;
  resetKey: number;
}

interface FormValues {
  brand: string;
  rentalPrice: string;
  minMileage: string;
  maxMileage: string;
}

const initialValues: FormValues = {
  brand: '',
  rentalPrice: '',
  minMileage: '',
  maxMileage: '',
};

const PRICE_STEP = 10;

const handleMileageChange = (
  event: ChangeEvent<HTMLInputElement>,
  setFieldValue: FormikHelpers<FormValues>['setFieldValue']
) => {
  const { name, value } = event.target;

  setFieldValue(name, value.replace(/\D/g, ''));
};

export default function Filters({ onSearch, resetKey }: FiltersProps) {
  const { data, error, isPending, isError } = useQuery({
    queryKey: ['carsFilters'],
    queryFn: getCarsFilters,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (isError) {
      toast.error(getErrorMessage(error, 'Failed to load filter options.'), {
        id: 'cars-filters-error',
      });
    }
  }, [error, isError]);

  const prices = data
    ? Array.from(
        {
          length:
            Math.floor((data.price.max - data.price.min) / PRICE_STEP) + 1,
        },
        (_, index) => data.price.min + index * PRICE_STEP
      )
    : [];

  const priceOptions = prices.map(price => ({
    value: String(price),
    label: String(price),
  }));

  const brandOptions =
    data?.brands.map(brand => ({ value: brand, label: brand })) ?? [];

  const handleSubmit = (values: FormValues) => {
    const hasFilters = Object.values(values).some(value => value.trim() !== '');

    if (!hasFilters) {
      toast.error('Please select at least one filter.');
      return;
    }

    const filters: CarFilters = {
      brand: values.brand || undefined,
      price: values.rentalPrice ? Number(values.rentalPrice) : undefined,
      minMileage: values.minMileage ? Number(values.minMileage) : undefined,
      maxMileage: values.maxMileage ? Number(values.maxMileage) : undefined,
    };
    onSearch(filters);
  };

  return (
    <Formik
      key={resetKey}
      initialValues={initialValues}
      onSubmit={handleSubmit}
    >
      {({ values, setFieldValue, resetForm }) => (
        <Form className={css.form}>
          <label className={css.field}>
            <span className={css.label}>Car brand</span>

            <Select
              instanceId="brand-select"
              inputId="brand-select-input"
              classNamePrefix="filterSelect"
              options={brandOptions}
              value={
                brandOptions.find(option => option.value === values.brand) ??
                null
              }
              onChange={option => setFieldValue('brand', option?.value ?? '')}
              placeholder="Choose a brand"
              isDisabled={isPending || isError}
              isSearchable={false}
              menuPlacement="bottom"
            />
          </label>

          <label className={css.field}>
            <span className={css.label}>Price/ 1 hour</span>

            <Select
              instanceId="price-select"
              inputId="price-select-input"
              classNamePrefix="filterSelect"
              options={priceOptions}
              value={
                priceOptions.find(
                  option => option.value === values.rentalPrice
                ) ?? null
              }
              onChange={option =>
                setFieldValue('rentalPrice', option?.value ?? '')
              }
              placeholder="Choose a price"
              isDisabled={isPending || isError}
              isSearchable={false}
              menuPlacement="bottom"
              formatOptionLabel={(option, { context }) =>
                context === 'value' ? `To $${option.value}` : option.label
              }
            />
          </label>

          <fieldset className={css.mileage}>
            <legend className={css.label}>Car mileage / km</legend>

            <div className={css.mileageFields}>
              <Field
                type="text"
                name="minMileage"
                placeholder="From"
                aria-label="Minimum mileage"
                inputMode="numeric"
                autoComplete="off"
                className={css.input}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  handleMileageChange(event, setFieldValue)
                }
              />

              <Field
                type="text"
                name="maxMileage"
                placeholder="To"
                aria-label="Maximum mileage"
                inputMode="numeric"
                autoComplete="off"
                className={css.input}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  handleMileageChange(event, setFieldValue)
                }
              />
            </div>
          </fieldset>

          <div className={css.actions}>
            <Button type="submit" className={css.searchButton}>
              Search
            </Button>

            <button
              type="button"
              className={css.clearButton}
              onClick={() => {
                resetForm();
                onSearch({});
              }}
            >
              Clear filters
            </button>
          </div>

        </Form>
      )}
    </Formik>
  );
}
