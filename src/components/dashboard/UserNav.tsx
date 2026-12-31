import { useSession, signOut } from 'next-auth/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';

export function UserNav() {
  const { data: session } = useSession();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="paper-link">Account</DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56 bg-gray-900/95 backdrop-blur-xl border border-white/10 text-white"
      >
        <div className="flex items-center justify-start gap-2 p-2">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium">{session?.user?.name || 'User'}</p>
            <p className="text-xs text-gray-400">{session?.user?.email}</p>
          </div>
        </div>
        <DropdownMenuSeparator className="bg-white/10" />
        <DropdownMenuItem className="focus:bg-white/10 cursor-pointer">
          <Link href="/profile/dreams" className="flex w-full">
            My Dreams
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="focus:bg-white/10 cursor-pointer">
          <Link href="/profile/stories" className="flex w-full">
            My Stories
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="focus:bg-white/10 cursor-pointer">
          <Link href="/profile" className="flex w-full">
            Profile Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-white/10" />
        <DropdownMenuItem
          className="focus:bg-white/10 cursor-pointer text-red-400 focus:text-red-400"
          onClick={() => signOut()}
        >
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
