import Image from 'next/image';
import css from './NoCarsFound.module.css';
import Button from '../Button/Button';

interface NoCarsFoundProps {
  onReset: () => void;
}

export default function NoCarsFound({ onReset }: NoCarsFoundProps) {
  return (
    <div className={css.wrapper}>
      <Image
        src="/images/no-cars-found.png"
        alt=""
        width={400}
        height={320}
        className={css.image}
      />

      <h2 className={css.title}>No cars found</h2>

      <p className={css.description}>
        We couldn&apos;t find any cars that match your current filters. Try
        changing your search criteria or reset the filters.
      </p>

      <Button
        outline
        type="button"
        className={css.resetButton}
        onClick={onReset}
      >
        Reset filters
      </Button>
    </div>
  );
}
