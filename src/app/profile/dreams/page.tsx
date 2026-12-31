import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/prisma';

const entryDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

export default async function DreamsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect('/auth/signin');

  const entries = await db.dream.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    select: { id: true, title: true, content: true, createdAt: true },
  });

  return (
    <div className="paper min-h-screen">
      <DashboardHeader />
      <main className="paper-width max-w-4xl py-12 sm:py-20">
        <h1 className="paper-heading">Your journal</h1>
        <p className="paper-copy mt-3">
          {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
        </p>

        {entries.length === 0 ? (
          <div className="mt-10 border-y border-[var(--paper-line)] py-7">
            <p className="paper-copy mb-5">Your entries will appear here after you save them.</p>
            <Link href="/dreams/new" className="paper-button">
              Write your first entry
            </Link>
          </div>
        ) : (
          <ul className="mt-10 border-t border-[var(--paper-line)]">
            {entries.map((entry) => (
              <li key={entry.id} className="border-b border-[var(--paper-line)]">
                <Link
                  href={`/dreams/${entry.id}`}
                  className="group grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-7"
                >
                  <time
                    dateTime={entry.createdAt.toISOString()}
                    className="pt-1 text-sm text-[var(--paper-muted)]"
                  >
                    {entryDate.format(entry.createdAt)}
                  </time>
                  <div className="min-w-0">
                    <h2 className="break-words font-serif text-2xl group-hover:underline">
                      {entry.title || 'Untitled entry'}
                    </h2>
                    <p className="paper-copy mt-1 line-clamp-2 break-words">{entry.content}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
