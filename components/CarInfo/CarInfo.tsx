import {
  BsCalendar2Week,
  BsCarFront,
  BsCheckCircle,
  BsFuelPump,
  BsGear,
  BsGeoAlt,
} from 'react-icons/bs';
import { PiRoadHorizon } from 'react-icons/pi';
import type { Car } from '@/types/car';
import css from './CarInfo.module.css';

interface CarInfoProps {
  car: Car;
}

export default function CarInfo({ car }: CarInfoProps) {
  const specifications = [
    { Icon: BsCalendar2Week, text: `Year: ${car.year}` },
    { Icon: BsCarFront, text: `Type: ${car.type}` },
    { Icon: BsFuelPump, text: `Fuel Consumption: ${car.fuelConsumption}` },
    { Icon: BsGear, text: `Engine: ${car.engine}` },
    { Icon: PiRoadHorizon, text: `Mileage: ${car.mileage} km` },
  ];

  return (
    <article className={css.card}>
      <div className={css.heading}>
        <h1 className={css.title}>
          {car.brand} {car.model}, {car.year}
        </h1>
        <p className={css.article}>Article: {car.stockNumber}</p>
      </div>
      <p className={css.location}>
        <BsGeoAlt size={16} aria-hidden />
        {car.location.city}, {car.location.country}
      </p>
      <p className={css.price}>${car.rentalPrice}</p>
      <p className={css.description}>{car.description}</p>

      <section className={css.section}>
        <h2 className={css.subtitle}>Rental Conditions:</h2>
        <ul className={css.list}>
          {car.rentalConditions.map(condition => (
            <li key={condition} className={css.item}>
              <BsCheckCircle size={16} className={css.icon} aria-hidden />
              {condition}
            </li>
          ))}
        </ul>
      </section>

      <section className={css.section}>
        <h2 className={css.subtitle}>Car Specifications:</h2>
        <ul className={css.list}>
          {specifications.map(({ Icon, text }) => (
            <li key={text} className={css.item}>
              <Icon size={16} className={css.icon} aria-hidden />
              {text}
            </li>
          ))}
        </ul>
      </section>

      <section className={css.section}>
        <h2 className={css.subtitle}>Features</h2>
        <ul className={css.list}>
          {car.features.map(feature => (
            <li key={feature} className={css.item}>
              <BsCheckCircle size={16} className={css.icon} aria-hidden />
              {feature}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
