'use client';

import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import Button from '@/components/Button/Button';
import Icon from '@/components/Icon/Icon';
import { createBookingRequest } from '@/lib/api/cars';

import css from './BookingForm.module.css';

interface BookingFormProps {
  carId: string;
}

interface BookingFormValues {
  name: string;
  email: string;
  comment: string;
}

const initialValues: BookingFormValues = {
  name: '',
  email: '',
  comment: '',
};

const validationSchema = Yup.object({
  name: Yup.string()
    .trim('Name cannot contain only spaces')
    .matches(/^[A-Za-zА-Яа-яЇїІіЄєҐґ' -]+$/, 'Please enter your name.')
    .min(2, 'Please enter your name.')
    .required('Please enter your name.'),
  email: Yup.string()
    .email('Please enter your email.')
    .required('Please enter your email.'),
  comment: Yup.string()
    .max(500, 'Comment must be 500 characters or less')
    .required('Comment is required'),
});

export default function BookingForm({ carId }: BookingFormProps) {
  const { mutate, isPending } = useMutation({
    mutationFn: (values: BookingFormValues) =>
      createBookingRequest(carId, values),
    onSuccess: response => {
      toast.success(response.message || 'Car booked successfully!');
    },
    onError: () => {
      toast.error('Failed to book a car.');
    },
  });

  return (
    <section className={css.booking} aria-labelledby="booking-title">
      <h2 id="booking-title" className={css.title}>
        Book your car now
      </h2>
      <p className={css.subtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          mutate(values, { onSuccess: () => resetForm() });
        }}
      >
        {({ errors, touched }) => (
          <Form className={css.form} noValidate>
            <label className={css.field}>
              {touched.name && errors.name && (
                <span className={css.floatingLabel}>Name*</span>
              )}
              <Field
                type="text"
                name="name"
                placeholder={touched.name && errors.name ? 'Name' : 'Name*'}
                aria-label="Name"
                className={`${css.input} ${touched.name && errors.name ? css.invalid : ''}`}
                aria-invalid={Boolean(touched.name && errors.name)}
              />
              {touched.name && errors.name && (
                <Icon name="error" className={css.errorIcon} />
              )}
              <ErrorMessage
                name="name"
                component="span"
                className={css.error}
              />
            </label>

            <label className={css.field}>
              {touched.email && errors.email && (
                <span className={css.floatingLabel}>Email*</span>
              )}
              <Field
                type="email"
                name="email"
                placeholder={touched.email && errors.email ? 'Email' : 'Email*'}
                aria-label="Email"
                className={`${css.input} ${touched.email && errors.email ? css.invalid : ''}`}
                aria-invalid={Boolean(touched.email && errors.email)}
              />
              {touched.email && errors.email && (
                <Icon name="error" className={css.errorIcon} />
              )}
              <ErrorMessage
                name="email"
                component="span"
                className={css.error}
              />
            </label>

            <label className={css.field}>
              <Field
                as="textarea"
                name="comment"
                placeholder="Comment"
                aria-label="Comment"
                className={`${css.textarea} ${touched.comment && errors.comment ? css.invalid : ''}`}
                aria-invalid={Boolean(touched.comment && errors.comment)}
              />
              {touched.comment && errors.comment && (
                <Icon
                  name="error"
                  className={`${css.errorIcon} ${css.textareaErrorIcon}`}
                />
              )}
              <ErrorMessage
                name="comment"
                component="span"
                className={css.error}
              />
            </label>

            <Button type="submit" className={css.submit} disabled={isPending}>
              {isPending ? 'Sending...' : 'Send'}
            </Button>
          </Form>
        )}
      </Formik>
    </section>
  );
}
