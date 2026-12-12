import css from './Loader.module.css';

export default function Loader() {
  return (
    <div className={css.loader} role="status">
      <span className={css.spinner} />
      <p className={css.title}>Loading cars...</p>
      <p className={css.text}>
        Please wait while we fetch the best cars for you
      </p>
    </div>
  );
}
