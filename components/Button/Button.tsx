import { BaseButtonProps } from './Button.types';
import clsx from 'clsx';
import css from './Button.module.css';

interface ButtonLinkProps extends BaseButtonProps {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

export default function Button({
  children,
  type = 'button',
  disabled = false,
  className,
  outline = false,
  onClick,
}: ButtonLinkProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={clsx(
        css.button,
        className,
        outline ? css.outline : css.primary
      )}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
