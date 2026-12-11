import Link from 'next/link';
import { BaseButtonProps } from './Button.types';
import clsx from 'clsx';
import css from './Button.module.css';

interface ButtonLinkProps extends BaseButtonProps {
  href: string;
}

export default function ButtonLink({
  children,
  href,
  className,
  outline = false,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        css.button,
        className,
        outline ? css.outline : css.primary
      )}
    >
      {children}
    </Link>
  );
}
