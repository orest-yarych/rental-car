'use client';

import Link from 'next/link';
import css from './Header.module.css';
import clsx from 'clsx';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface NavItem {
  href: string;
  label: string;
}

const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/catalog', label: 'Catalog' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={clsx('container', css.header)}>
      <Link href="/" className={css.logo}>
        <Image src="/logo.svg" alt="RentalCar" width={104} height={16} />
      </Link>
      <nav className={css.nav}>
        <ul className={css.navList}>
          {navItems.map(({ href, label }) => (
            <li key={label}>
              <Link
                href={href}
                className={clsx(css.link, pathname === href && css.active)}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
