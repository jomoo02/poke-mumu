import React, { Suspense } from 'react';

import { SidebarInset, SidebarProvider } from '@/_shared/ui/sidebar';
import AppHeader from '@/_app/app-header';
import AppSidebar from '@/_app/app-sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
  // @breadcrumb 슬롯은 끔 (2026-12-10). 슬롯 폴더도 지웠다. 다시 켤 때는 git 기록의 app/(app)/@breadcrumb를 되살린다
  // breadcrumb: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="font-suit">
      <Suspense>
        {/* 사이드바: 1280 이상 펼침(접으면 레일), 1280 미만은 헤더 버튼으로 여는 서랍만 (2026-12-15 되살림) */}
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <AppHeader />
            <div className="flex w-full min-h-0 flex-1">{children}</div>
          </SidebarInset>
        </SidebarProvider>
      </Suspense>
    </div>
  );
}
