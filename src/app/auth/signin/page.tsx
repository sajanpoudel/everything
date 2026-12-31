import Link from 'next/link';
import SignInForm from '@/components/auth/SignInForm';

export default function SignInPage() {
  return (
    <div className="paper min-h-screen">
      <header className="paper-width border-b border-[var(--paper-line)] py-5">
        <Link href="/" className="paper-wordmark">
          Everything
        </Link>
      </header>
      <main className="paper-width max-w-md py-12 sm:py-16">
        <h1 className="paper-heading">Sign in</h1>
        <p className="paper-copy mt-3">
          New to Everything?{' '}
          <Link href="/auth/signup" className="underline">
            Create an account
          </Link>
        </p>
        <SignInForm
          googleEnabled={Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET)}
        />
      </main>
    </div>
  );
}
