import Image from 'next/image';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { HomeHeader } from '@/components/HomeHeader';

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  if (session?.user) redirect('/feed');

  return (
    <div className="paper min-h-screen">
      <HomeHeader />
      <section className="paper-width home-hero" aria-labelledby="home-title">
        <div className="home-intro">
          <h1 id="home-title" className="paper-title">
            Write it down
            <br className="hidden sm:block" /> before it fades.
          </h1>
          <p className="paper-copy max-w-sm">
            Everything is a dream journal. Save what you remember, notice what comes back, and share
            a story when you’re ready.
          </p>
          <Link href="/auth/signup" className="paper-button">
            Start a journal
          </Link>
        </div>
        <figure className="home-figure">
          <Image
            src="/images/footbridge.jpg"
            alt="A wooden footbridge disappearing into morning fog"
            width={1200}
            height={800}
            sizes="(max-width: 767px) 94vw, 55vw"
            priority
          />
          <figcaption>
            <span>From the journal</span>
            <cite>The bridge out past the reeds</cite>
          </figcaption>
        </figure>
      </section>
      <section className="paper-width home-notes" aria-label="How Everything works">
        <div>
          <h2>Keep a journal</h2>
          <p>Write or dictate an entry. Entries are private by default.</p>
        </div>
        <div>
          <h2>Notice patterns</h2>
          <p>Return to recurring places, feelings, and details in your entries.</p>
        </div>
        <div>
          <h2>Share a story</h2>
          <p>Read stories from the community and choose what to share from your own journal.</p>
        </div>
      </section>
      <footer className="paper-width home-footer">
        <span>Everything</span>
        <Link href="https://github.com/sajanpoudel/everything" className="paper-link">
          Source on GitHub
        </Link>
      </footer>
    </div>
  );
}
