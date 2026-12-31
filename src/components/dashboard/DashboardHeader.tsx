'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SearchBar } from '@/components/search/SearchBar';
import { UserNav } from '@/components/dashboard/UserNav';

const destinations = [
  { href: '/profile/dreams', label: 'Journal' },
  { href: '/feed', label: 'Community' },
  { href: '/dashboard', label: 'Patterns' },
];

export function DashboardHeader() {
  const pathname = usePathname();

  return (
    <header className="paper-header sticky top-0 z-40">
      <div className="paper-width flex min-h-16 flex-wrap items-center gap-x-5 gap-y-3 py-3">
        <Link href="/feed" className="paper-wordmark mr-auto">
          Everything
        </Link>
        <nav
          aria-label="Workspace"
          className="order-last flex w-full items-center gap-3 md:order-none md:gap-6 md:w-auto"
        >
          {destinations.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className="paper-link"
            >
              {label}
            </Link>
          ))}
          {pathname !== '/dreams/new' && (
            <div className="ml-auto md:hidden">
              <Link href="/dreams/new" className="paper-button">
                New entry
              </Link>
            </div>
          )}
        </nav>
        <SearchBar />
        <UserNav />
        {pathname !== '/dreams/new' && (
          <div className="hidden md:block">
            <Link href="/dreams/new" className="paper-button">
              New entry
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
