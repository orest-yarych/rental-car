import { Car } from '@/types/cars';
import Image from 'next/image';
import css from './CarCard.module.css';
import ButtonLink from '../Button/ButtonLink';

interface CarCardProps {
  car: Car;
  isEager: boolean;
}

export default function CarCard({ car, isEager }: CarCardProps) {
  const {
    id,
    img,
    brand,
    model,
    year,
    rentalPrice,
    rentalCompany,
    type,
    mileage,
    location,
  } = car;

  const formattedMileage = mileage.toLocaleString('en-US').replaceAll(',', ' ');

  return (
    <>
      <Image
        src={img}
        alt={`${brand} ${model}`}
        width={244}
        height={268}
        className={css.image}
        loading={isEager ? 'eager' : 'lazy'}
      />

      <div className={css.titleInfo}>
        <h2 className={css.title}>
          {brand} <span>{model}</span>, {year}
        </h2>

        <p>${rentalPrice}</p>
      </div>

      <div className={css.features}>
        <div className={css.row}>
          <span className={css.feature}>{location.city}</span>
          <span className={css.feature}>{location.country}</span>
        </div>

        <div className={css.row}>
          <span className={css.feature}>{rentalCompany}</span>
        </div>

        <div className={css.row}>
          <span className={css.feature}>{type}</span>
          <span className={css.feature}>{mileage} km</span>
        </div>
      </div>
      <ButtonLink href={`/catalog/${id}`} className={css.btn} target="_blank">
        Read More
      </ButtonLink>
    </>
  );
}
