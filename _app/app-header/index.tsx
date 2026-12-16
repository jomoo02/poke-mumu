import Link from 'next/link';
import { Suspense } from 'react';

import { cn } from '@/_shared/lib/cn';
import { SidebarTrigger } from '@/_shared/ui/sidebar';

import ThemeToggle from './theme-toggle';

// 메뉴는 사이드바가 맡는다 (헤더는 사이드바 버튼 · 로고 · 테마)
export default function AppHeader() {
  return (
    <header
      className={cn(
        // 불투명 배경 (흐림 효과 없음): 아래로 지나가는 목록·표 머리글이 비치지 않게
        'sticky top-0 z-50 w-full bg-background border-b',
      )}
    >
      <div className="flex h-(--header-height) gap-1 items-center justify-between w-full px-2 sm:px-4 md:px-6">
        <div className="flex items-center gap-2.5 ">
          <SidebarTrigger className="rounded-4xl size-10 border-0 lg:hidden" />
          <Link
            href="/"
            className="px-1 -mx-1 text-xl font-extrabold text-foreground lg:hidden"
          >
            포케무무
          </Link>
        </div>
        <div className="flex items-center gap-x-1">
          <Suspense>
            <ThemeToggle />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
