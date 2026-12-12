import Image from 'next/image';
import css from './NoCarsFound.module.css';

interface NoCarsFoundProps {
  onReset: () => void;
}

export default function NoCarsFound({ onReset }: NoCarsFoundProps) {
  return (
    <section className={css.section}>
      <Image src="/no-cars.png" alt="" width={414} height={388} />
      <h2 className={css.title}>No cars found</h2>
      <p className={css.text}>
        We couldn’t find any cars that match your current filters. Try changing
        your search criteria or reset the filters.
      </p>
      <button
        type="button"
        className="button button-outline"
        onClick={onReset}
      >
        Reset filters
      </button>
    </section>
  );
}
