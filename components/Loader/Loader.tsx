import clsx from 'clsx';

import css from './Loader.module.css';

interface LoaderProps {
  title?: string;
  description?: string;
  fullScreen?: boolean;
}

export default function Loader({
  title = 'Loading cars...',
  description = 'Please wait while we fetch the best cars for you',
  fullScreen = false,
}: LoaderProps) {
  return (
    <div className={clsx(css.overlay, fullScreen && css.fullScreen)}>
      <div className={css.content} role="status">
        <div className={css.spinner} aria-hidden="true" />

        <p className={css.title}>{title}</p>

        <p className={css.description}>{description}</p>
      </div>
    </div>
  );
}
