'use client';

import { useMutation } from '@tanstack/react-query';
import { Form, Formik, type FormikHelpers } from 'formik';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import { createBooking } from '@/lib/api';
import type { BookingData } from '@/types/car';
import FormField from '../FormField/FormField';
import css from './BookingForm.module.css';

const initialValues = { name: '', email: '', comment: '' };

const bookingSchema = Yup.object({
  name: Yup.string()
    .trim()
    .matches(/^\D*$/, 'Name must not contain digits.')
    .required('Please enter your name.'),
  email: Yup.string()
    .trim()
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, {
      message: 'Please enter a valid email.',
      excludeEmptyString: true,
    })
    .required('Please enter your email.'),
  comment: Yup.string().trim(),
});

interface BookingFormProps {
  carId: string;
}

export default function BookingForm({ carId }: BookingFormProps) {
  const { mutate, isPending } = useMutation({
    mutationFn: (bookingData: BookingData) => createBooking(carId, bookingData),
  });

  const handleSubmit = (
    values: typeof initialValues,
    { resetForm }: FormikHelpers<typeof initialValues>
  ) => {
    const { name, email, comment } = bookingSchema.cast(values);

    mutate(
      { name, email, comment: comment || undefined },
      {
        onSuccess: ({ message }) => {
          toast.success(message);
          resetForm();
        },
        onError: () => {
          toast.error('Could not send your request. Please try again.');
        },
      }
    );
  };

  return (
    <section className={css.card}>
      <h2 className={css.title}>Book your car now</h2>
      <p className={css.text}>
        Stay connected! We are always ready to help you.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={bookingSchema}
        onSubmit={handleSubmit}
      >
        <Form className={css.form} noValidate>
          <FormField name="name" label="Name*" autoComplete="name" />
          <FormField
            name="email"
            label="Email*"
            type="email"
            autoComplete="email"
          />
          <FormField name="comment" label="Comment" multiline />
          <button
            type="submit"
            className={`button ${css.button}`}
            disabled={isPending}
          >
            {isPending ? 'Sending...' : 'Send'}
          </button>
        </Form>
      </Formik>
    </section>
  );
}
