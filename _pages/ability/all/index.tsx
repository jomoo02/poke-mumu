import { Suspense } from 'react';

import { getListAbilities } from './api/ability';
import { PAGE_TITLE } from './config';
import PageView from './ui/page-view';
import PageViewSkeleton from './ui/page-view-skeleton';

export default function AbilityAllPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">{PAGE_TITLE}</h1>
      <Suspense fallback={<PageViewSkeleton />}>
        <AbilityAllContent />
      </Suspense>
    </div>
  );
}

async function AbilityAllContent() {
  const abilities = await getListAbilities();

  // PageView는 URL(검색·페이지)을 읽으므로 링크마다 다르다 → shared App Shell에 못 들어간다.
  // 경계를 여기 두어 캐시된 목록(abilities)은 shell에 담기고, URL을 읽는 화면만 이 경계 뒤로 미룬다
  return (
    <Suspense fallback={<PageViewSkeleton />}>
      <PageView abilities={abilities} />
    </Suspense>
  );
}
