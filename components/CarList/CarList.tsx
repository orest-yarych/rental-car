import { Car } from '@/types/cars';
import CarCard from '../CarCard/CarCard';
import css from './CarList.module.css';

interface CarListProps {
  cars: Car[];
}

export default function CarList({ cars }: CarListProps) {
  return (
    <ul className={css.list}>
      {cars.map((car, index) => (
        <li key={car.id} className={css.card}>
          <CarCard car={car} isEager={index < 4} />
        </li>
      ))}
    </ul>
  );
}
