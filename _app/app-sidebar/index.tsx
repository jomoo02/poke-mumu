import Link from 'next/link';
import { Suspense } from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/_shared/ui/sidebar';

import NavMain from './nav-main';
import ThemeToggle from './theme-toggle';
import NavHome from './nav-home';

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="group-data-[side=left]:border-r-0">
      {/* 햄버거 아이콘의 x를 메뉴 아이콘과 맞춘다
          펼침·서랍: 그룹 여백 12px + 버튼 안 여백 12px = 24px → 여백 12px(px-3) + 44px 버튼 가운데 20px 아이콘
          레일: 메뉴 아이콘이 레일 가운데 → 버튼도 가운데 (로고 숨김) */}
      <SidebarHeader className="h-14 flex-row items-center gap-2 px-3 py-0 group-data-[mode=rail]:justify-center group-data-[mode=rail]:px-2">
        <SidebarTrigger className="size-11 shrink-0 rounded-4xl" />
        <Link
          href={'/'}
          className="flex-1 truncate text-xl font-extrabold text-foreground group-data-[mode=rail]:hidden"
        >
          포케무무
        </Link>
      </SidebarHeader>
      <Suspense>
        <SidebarContent>
          <NavHome />
          <NavMain />
        </SidebarContent>
      </Suspense>
      <SidebarFooter className="p-3 group-data-[mode=rail]:px-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <ThemeToggle />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
