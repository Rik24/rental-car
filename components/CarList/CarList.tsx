import type { Car } from '@/types/car';
import CarCard from '../CarCard/CarCard';
import css from './CarList.module.css';

const CARS_PER_ROW = 4;

interface CarListProps {
  cars: Car[];
}

export default function CarList({ cars }: CarListProps) {
  return (
    <ul className={css.list}>
      {cars.map((car, index) => (
        <li key={car.id}>
          <CarCard car={car} isFirstRow={index < CARS_PER_ROW} />
        </li>
      ))}
    </ul>
  );
}
