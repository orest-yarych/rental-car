import Link from 'next/link';
import { BaseButtonProps } from './Button.types';
import clsx from 'clsx';
import css from './Button.module.css';
import { HTMLAttributeAnchorTarget } from 'react';

interface ButtonLinkProps extends BaseButtonProps {
  href: string;
  target?: HTMLAttributeAnchorTarget;
}

export default function ButtonLink({
  children,
  href,
  className,
  outline = false,
  target,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        css.button,
        className,
        outline ? css.outline : css.primary
      )}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
    >
      {children}
    </Link>
  );
}
