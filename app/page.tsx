import Image from 'next/image';
import Link from 'next/link';
import css from './Home.module.css';

export default function HomePage() {
  return (
    <main>
      <section className={css.hero}>
        <Image
          src="/hero.jpg"
          alt="Silver sports car driving on a highway"
          fill
          preload
          sizes="100vw"
          className={css.image}
        />
        <div className={css.content}>
          <h1 className={css.title}>Find your perfect rental car</h1>
          <p className={css.text}>
            Reliable and budget-friendly rentals for any journey
          </p>
          <Link href="/catalog" className={`button ${css.link}`}>
            View Catalog
          </Link>
        </div>
      </section>
    </main>
  );
}
