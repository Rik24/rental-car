import Image from 'next/image';
import Link from 'next/link';
import type { Car } from '@/types/car';
import { formatMileage } from '@/lib/formatMileage';
import css from './CarCard.module.css';

interface CarCardProps {
  car: Car;
  isFirstRow: boolean;
}

export default function CarCard({ car, isFirstRow }: CarCardProps) {
  const { id, brand, model, year, img, rentalPrice, location } = car;

  return (
    <article className={css.card}>
      <div className={css.imageWrapper}>
        <Image
          src={img}
          alt={`${brand} ${model}`}
          fill
          sizes="335px"
          loading={isFirstRow ? 'eager' : 'lazy'}
          className={css.image}
        />
      </div>

      <div className={css.heading}>
        <h2 className={css.title}>
          {brand} <span className={css.model}>{model}</span>, {year}
        </h2>
        <p>${rentalPrice}</p>
      </div>

      <div className={css.details}>
        <ul className={css.row}>
          <li className={css.item}>{location.city}</li>
          <li className={css.item}>{location.country}</li>
          <li
            className={`${css.item} ${css.company}`}
            title={car.rentalCompany}
          >
            {car.rentalCompany}
          </li>
        </ul>
        <ul className={css.row}>
          <li className={css.item}>{car.type}</li>
          <li>{formatMileage(car.mileage)} km</li>
        </ul>
      </div>

      <Link
        href={`/catalog/${id}`}
        prefetch={false}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read more about ${brand} ${model}`}
        className={`button ${css.link}`}
      >
        Read more
      </Link>
    </article>
  );
}
