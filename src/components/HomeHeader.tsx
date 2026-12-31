import Link from 'next/link';

export function HomeHeader() {
  return (
    <header className="paper-header">
      <div className="paper-width flex min-h-16 flex-wrap items-center justify-between gap-4 py-3">
        <Link href="/" className="paper-wordmark">
          Everything
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5">
          <Link href="/auth/signin" className="paper-link">
            Sign in
          </Link>
          <Link href="/auth/signup" className="paper-button">
            Start a journal
          </Link>
        </nav>
      </div>
    </header>
  );
}
