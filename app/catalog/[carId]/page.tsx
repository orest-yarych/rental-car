import Image from 'next/image';
import type { Metadata } from 'next';
import css from './page.module.css';
import { getCarById } from '@/lib/api/cars';
import BookingForm from '@/components/BookingForm/BookingForm';
import CarDetails from '@/components/CarDetails/CarDetails';
import clsx from 'clsx';

interface CarDetailsPageProps {
  params: Promise<{ carId: string }>;
}

export async function generateMetadata({
  params,
}: CarDetailsPageProps): Promise<Metadata> {
  const { carId } = await params;
  const car = await getCarById(carId);
  const carName = `${car.brand} ${car.model}`;
  const carDescription = [
    `${carName}, ${car.year}.`,
    car.description,
    `Location: ${car.location.city}, ${car.location.country}.`,
    `Mileage: ${car.mileage.toLocaleString('en-US')} km.`,
    `Rental price: $${car.rentalPrice}.`,
  ].join(' ');

  return {
    title: `${carName} | RentalCar`,
    description: carDescription,
    openGraph: {
      title: `${carName} | RentalCar`,
      description: carDescription,
      images: [{ url: car.img, alt: carName }],
    },
  };
}

export default async function CarDetailsPage({ params }: CarDetailsPageProps) {
  const { carId } = await params;

  const car = await getCarById(carId);

  return (
    <section className={clsx('container', css.details)}>
      <div className={css.leftColumn}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          width={640}
          height={512}
          className={css.image}
        />

        <BookingForm carId={carId} />
      </div>

      <CarDetails car={car} />
    </section>
  );
}
