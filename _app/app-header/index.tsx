import Link from 'next/link';

import { SidebarTrigger } from '@/_shared/ui/sidebar';

// 1280 미만에서만 보이는 헤더 (사이드바 서랍 버튼 · 로고). 1280 이상은 사이드바가 로고·버튼을 맡는다
// 메뉴·테마는 사이드바에 있다
export default function AppHeader() {
  return (
    // 불투명 배경 (흐림 효과 없음): 아래로 지나가는 목록·표 머리글이 비치지 않게
    <header className="sticky top-0 z-50 w-full bg-background border-b xl:hidden">
      <div className="flex h-(--header-height) items-center gap-2.5 w-full px-2 sm:px-4 md:px-6">
        <SidebarTrigger className="rounded-4xl size-10 border-0" />
        <Link
          href="/"
          className="px-1 -mx-1 text-xl font-extrabold text-foreground"
        >
          포케무무
        </Link>
      </div>
    </header>
  );
}
