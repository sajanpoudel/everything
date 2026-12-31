import Link from 'next/link';
import SignUpForm from '@/components/auth/SignUpForm';

export default function SignUpPage() {
  return (
    <div className="paper min-h-screen">
      <header className="paper-width border-b border-[var(--paper-line)] py-5">
        <Link href="/" className="paper-wordmark">
          Everything
        </Link>
      </header>
      <main className="paper-width max-w-md py-12 sm:py-16">
        <h1 className="paper-heading">Start your journal</h1>
        <p className="paper-copy mt-3">
          Already have an account?{' '}
          <Link href="/auth/signin" className="underline">
            Sign in
          </Link>
        </p>
        <SignUpForm />
      </main>
    </div>
  );
}
