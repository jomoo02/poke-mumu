import React, { Suspense } from 'react';

import AppHeader from '@/_app/app-header';

interface MainLayoutProps {
  children: React.ReactNode;
  // @breadcrumb 슬롯은 끔 (2026-12-10). 슬롯 폴더도 지웠다. 다시 켤 때는 git 기록의 app/(app)/@breadcrumb를 되살린다
  // breadcrumb: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="font-suit">
      <Suspense>
        <AppHeader />
        <div className=" w-full min-h-0 flex-1 min-w-0">
          <main className="flex-1">
            {/* 본문 맨 위 (제목 자리). 폭·좌우 여백은 PageLayoutContainer와 같다. 슬롯이 비면 숨긴다 */}
            {/* <div className="mx-auto w-full max-w-318 px-4 py-4 empty:hidden sm:px-6">
              <div className="py-1">{breadcrumb}</div>
            </div> */}
            {children}
          </main>
        </div>
      </Suspense>
    </div>
  );
}
