import Image from 'next/image';
import clsx from 'clsx';
import css from './Hero.module.css';
import ButtonLink from '../Button/ButtonLink';

export default function Hero() {
  return (
    <section className={clsx('container', css.hero)}>
      <Image
        src="/images/car-bg.webp"
        alt=""
        fill
        sizes="(max-width: 1440px) 100vw, 1440px"
        preload
        className={css.image}
      />

      <div className={css.content}>
        <h1 className={css.title}>Find your perfect rental car</h1>

        <p className={css.description}>
          Reliable and budget-friendly rentals for any journey
        </p>

        <ButtonLink href="/catalog" className={css.link}>
          View Catalog
        </ButtonLink>
      </div>
    </section>
  );
}
