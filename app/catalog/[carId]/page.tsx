import { cache } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { isAxiosError } from 'axios';
import BookingForm from '@/components/BookingForm/BookingForm';
import CarInfo from '@/components/CarInfo/CarInfo';
import { fetchCarById } from '@/lib/api';
import css from './CarDetails.module.css';

interface CarDetailsPageProps {
  params: Promise<{ carId: string }>;
}

export const revalidate = 3600;

// No pages at build time: each one is rendered on the first visit and cached
export function generateStaticParams() {
  return [];
}

const getCar = cache(async (carId: string) => {
  try {
    return await fetchCarById(carId);
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) {
      notFound();
    }
    throw error;
  }
});

export async function generateMetadata({
  params,
}: CarDetailsPageProps): Promise<Metadata> {
  const { carId } = await params;
  const { brand, model, year, description, img } = await getCar(carId);
  const title = `${brand} ${model}, ${year}`;

  return {
    title,
    description,
    openGraph: { title, description, images: [img] },
  };
}

export default async function CarDetailsPage({ params }: CarDetailsPageProps) {
  const { carId } = await params;
  const car = await getCar(carId);

  return (
    <main className={css.main}>
      <Image
        src={car.img}
        alt={`${car.brand} ${car.model}`}
        width={640}
        height={512}
        preload
        className={css.photo}
      />
      <CarInfo car={car} />
      <BookingForm carId={car.id} />
    </main>
  );
}
