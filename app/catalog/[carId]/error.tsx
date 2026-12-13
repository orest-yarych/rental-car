'use client';

import { useEffect } from 'react';
import toast from 'react-hot-toast';

import Button from '@/components/Button/Button';
import { getErrorMessage } from '@/lib/api/api';
import clsx from 'clsx';
import css from './page.module.css';

interface CarDetailsErrorProps {
  error: unknown;
  retry: () => void;
}

export default function CarDetailsError({
  error,
  retry,
}: CarDetailsErrorProps) {
  useEffect(() => {
    toast.error(getErrorMessage(error, 'Failed to load car details.'), {
      id: 'car-details-error',
    });
  }, [error]);

  return (
    <section className={clsx('container', css.errorContainer)}>
      <h1>Unable to load car details</h1>
      <Button type="button" onClick={retry}>
        Try again
      </Button>
    </section>
  );
}
