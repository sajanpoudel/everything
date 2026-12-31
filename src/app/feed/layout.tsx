import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DreamSpaces } from '@/components/social/DreamSpaces';
import { FriendsList } from '@/components/social/FriendsList';
import { SuggestedFriends } from '@/components/social/SuggestedFriends';
import { TrendingDreams } from '@/components/social/TrendingDreams';

export default function FeedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="paper min-h-screen">
      <DashboardHeader />
      <div className="paper-width grid items-start gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-14">
        <main className="min-w-0">{children}</main>
        <aside
          aria-label="Community activity"
          className="grid gap-3 rounded bg-[#26382e] p-4 sm:grid-cols-2 lg:grid-cols-1"
        >
          <DreamSpaces />
          <TrendingDreams />
          <FriendsList />
          <SuggestedFriends />
        </aside>
      </div>
    </div>
  );
}
