import css from './Loader.module.css';

export default function Loader() {
  return (
    <div className={css.overlay}>
      <div className={css.content} role="status">
        <div className={css.spinner} aria-hidden="true" />

        <p className={css.title}>Loading cars...</p>

        <p className={css.description}>
          Please wait while we fetch the best cars for you
        </p>
      </div>
    </div>
  );
}
