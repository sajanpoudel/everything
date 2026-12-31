import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { NewDreamForm } from '@/components/dreams/NewDreamForm';
import { authOptions } from '@/lib/auth';

export default async function NewDreamPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect('/auth/signin');

  return (
    <div className="paper min-h-screen">
      <DashboardHeader />
      <main className="paper-width max-w-3xl py-12 sm:py-16">
        <h1 className="paper-heading">New journal entry</h1>
        <p className="paper-copy mt-3 mb-8">Begin with the detail you remember most clearly.</p>
        <NewDreamForm />
      </main>
    </div>
  );
}
