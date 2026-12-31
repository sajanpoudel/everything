import Image from 'next/image';
import Link from 'next/link';
import type { Prisma } from '@prisma/client';
import { formatDate } from '@/lib/utils';
import { readStoryContent } from '@/lib/story-preview';

interface FeedStory {
  id: string;
  content: Prisma.JsonValue;
  createdAt: Date;
  publishedAt: Date | null;
  user: { name: string | null };
  _count: { likes: number; comments: number };
}

export function DreamFeed({ stories }: { stories: FeedStory[] }) {
  return (
    <div className="divide-y divide-[var(--paper-line)] border-y border-[var(--paper-line)]">
      {stories.map((story) => {
        const { title, introduction, sections, scenes } = readStoryContent(story.content);
        const imageUrl = (sections ?? scenes)?.[0]?.imageUrl;
        const date = story.publishedAt ?? story.createdAt;
        return (
          <article key={story.id} className="py-6 sm:py-8">
            <p className="mb-2 text-sm text-[var(--paper-muted)]">
              {story.user.name || 'Anonymous'} ·{' '}
              <time dateTime={date.toISOString()}>{formatDate(date)}</time>
            </p>
            <h2 className="font-serif text-3xl leading-tight">
              <Link href={`/stories/${story.id}`} className="hover:underline">
                {title || 'Untitled story'}
              </Link>
            </h2>
            {introduction && <p className="paper-copy mt-3 line-clamp-3">{introduction}</p>}
            {imageUrl && (
              <div className="relative mt-5 aspect-[2/1] overflow-hidden rounded">
                <Image
                  src={imageUrl}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 96vw, 800px"
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}
            <p className="mt-4 flex flex-wrap gap-x-5 text-sm text-[var(--paper-muted)]">
              <span>
                {story._count.likes} {story._count.likes === 1 ? 'like' : 'likes'}
              </span>
              <span>
                {story._count.comments} {story._count.comments === 1 ? 'comment' : 'comments'}
              </span>
            </p>
          </article>
        );
      })}
    </div>
  );
}
