import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchFilters } from '@/lib/api';
import type { CarFilters } from '@/types/car';
import Select from '../Select/Select';
import css from './Filters.module.css';

const PRICE_STEP = 10;

function getPriceOptions(min: number, max: number): string[] {
  const options: string[] = [];
  for (let price = min; price <= max; price += PRICE_STEP) {
    options.push(String(price));
  }
  return options;
}

interface FiltersProps {
  values: CarFilters;
  onChange: (values: CarFilters) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export default function Filters({
  values,
  onChange,
  onSubmit,
  onReset,
}: FiltersProps) {
  const [hasRangeError, setHasRangeError] = useState(false);

  const { data } = useQuery({
    queryKey: ['filters'],
    queryFn: fetchFilters,
    staleTime: Infinity,
  });

  const { brand, price, minMileage, maxMileage } = values;

  const handleMileageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    onChange({ ...values, [name]: value.replace(/\D/g, '') });
    setHasRangeError(false);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (minMileage && maxMileage && Number(minMileage) > Number(maxMileage)) {
      setHasRangeError(true);
      return;
    }

    onSubmit();
  };

  const handleReset = () => {
    setHasRangeError(false);
    onReset();
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <Select
        label="Car brand"
        buttonText={brand || 'Choose a brand'}
        options={data?.brands ?? []}
        value={brand}
        onChange={value => onChange({ ...values, brand: value })}
      />

      <Select
        label="Price/ 1 hour"
        buttonText={price ? `To $${price}` : 'Choose a price'}
        options={data ? getPriceOptions(data.price.min, data.price.max) : []}
        value={price}
        onChange={value => onChange({ ...values, price: value })}
      />

      <fieldset className={css.mileage}>
        <legend className={css.legend}>Car mileage / km</legend>
        <div className={css.inputs}>
          <input
            className={css.input}
            type="text"
            inputMode="numeric"
            name="minMileage"
            placeholder="From"
            aria-label="Mileage from"
            autoComplete="off"
            maxLength={7}
            value={minMileage}
            onChange={handleMileageChange}
          />
          <input
            className={css.input}
            type="text"
            inputMode="numeric"
            name="maxMileage"
            placeholder="To"
            aria-label="Mileage to"
            autoComplete="off"
            maxLength={7}
            value={maxMileage}
            onChange={handleMileageChange}
          />
        </div>
      </fieldset>

      <button type="submit" className="button">
        Search
      </button>

      {hasRangeError && (
        <p className={css.error} role="alert">
          “From” must not be greater than “To”
        </p>
      )}

      <button type="button" className={css.clear} onClick={handleReset}>
        Clear filters
      </button>
    </form>
  );
}
