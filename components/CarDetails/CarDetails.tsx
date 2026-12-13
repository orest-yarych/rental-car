import Icon from '@/components/Icon/Icon';
import { Car } from '@/types/cars';

import css from './CarDetails.module.css';

interface CarDetailsProps {
  car: Car;
}

const formatMileage = (mileage: number) =>
  `${mileage.toLocaleString('en-US').replaceAll(',', ' ')} km`;

export default function CarDetails({ car }: CarDetailsProps) {
  return (
    <article className={css.details}>
      <div className={css.header}>
        <h1 className={css.title}>
          {car.brand} {car.model}, {car.year},
        </h1>
        <span className={css.article}>Article: {car.stockNumber}</span>
      </div>

      <span className={css.location}>
        <Icon name="location" />
        {car.location.city}, {car.location.country}
      </span>

      <p className={css.price}>${car.rentalPrice}</p>

      <p className={css.description}>{car.description}</p>

      <section className={css.section} aria-labelledby="rental-conditions">
        <h2 id="rental-conditions" className={css.sectionTitle}>
          Rental Conditions:
        </h2>

        <ul className={css.sectionList}>
          {car.rentalConditions.map(condition => (
            <li key={condition} className={css.condition}>
              <Icon name="check-circle" size={16} />
              <span>{condition}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={css.section} aria-labelledby="car-specifications">
        <h2 className={css.sectionTitle}>Car Specifications:</h2>

        <ul className={css.sectionList}>
          <li>
            <Icon name="calendar" />
            <span>Year: {car.year}</span>
          </li>
          <li>
            <Icon name="car" />
            <span>Type: {car.type}</span>
          </li>
          <li>
            <Icon name="fuel-pump" />
            <span>Fuel Consumption: {car.fuelConsumption}</span>
          </li>
          <li>
            <Icon name="gear" />
            <span>Engine Size: {car.engine}</span>
          </li>
          <li>
            <Icon name="road-horizon" />
            <span>Mileage: {formatMileage(car.mileage)}</span>
          </li>
        </ul>
      </section>

      <section className={css.section} aria-labelledby="accessories">
        <h2 id="accessories" className={css.sectionTitle}>
          Accessories and functionalities:
        </h2>

        <ul className={css.sectionList}>
          {car.features.map(feature => (
            <li key={feature}>
              <Icon name="check-circle" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
