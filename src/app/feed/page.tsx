import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/prisma';
import { DreamFeed } from '@/components/dreams/DreamFeed';

/** Page rendered at /feed. */
export default async function FeedPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/auth/signin');
  }

  const stories = await db.dreamStory.findMany({
    where: {
      isPublic: true,
    },
    include: {
      user: {
        select: {
          name: true,
        },
      },
      _count: {
        select: {
          likes: true,
          comments: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <>
      <h1 className="paper-heading">Community</h1>
      <p className="paper-copy mt-3 mb-8">Dream stories people chose to share.</p>
      {stories.length ? (
        <DreamFeed stories={stories} />
      ) : (
        <p className="paper-copy border-y border-[var(--paper-line)] py-6">
          Shared stories will appear here.
        </p>
      )}
    </>
  );
}
