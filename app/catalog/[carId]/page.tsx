import Image from 'next/image';
import css from './page.module.css';
import { getCarById } from '@/lib/api/cars';
import BookingForm from '@/components/BookingForm/BookingForm';
import CarDetails from '@/components/CarDetails/CarDetails';
import clsx from 'clsx';

interface CarDetailsPageProps {
  params: Promise<{ carId: string }>;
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
