import React, { Suspense } from 'react';

import { SidebarInset, SidebarProvider } from '@/_shared/ui/sidebar';
import AppBreadcrumbBar from '@/_app/app-breadcrumb-bar';
import AppHeader from '@/_app/app-header';
import AppSidebar from '@/_app/app-sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
  // @breadcrumb 슬롯 (2026-12-16 되살림): 본문과 따로 그려져, 이동할 때 부모 단계가 먼저 남고 이름만 바뀐다
  // 막대 틀은 레이아웃이 늘 그리고 슬롯은 내용만 채운다. 새 경로를 만들면 슬롯 페이지도 함께 만든다 (홈은 null)
  breadcrumb: React.ReactNode;
}

export default function MainLayout({ children, breadcrumb }: MainLayoutProps) {
  return (
    <div className="font-suit">
      <Suspense>
        {/* 사이드바: 1280 이상 펼침(접으면 레일), 1280 미만은 헤더 버튼으로 여는 서랍만 (2026-12-15 되살림) */}
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <AppHeader />
            <AppBreadcrumbBar>{breadcrumb}</AppBreadcrumbBar>
            <div className="flex w-full min-h-0 flex-1">{children}</div>
          </SidebarInset>
        </SidebarProvider>
      </Suspense>
    </div>
  );
}
