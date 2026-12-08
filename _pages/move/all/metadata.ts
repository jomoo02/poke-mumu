import type { Metadata } from 'next';

const SITE_NAME = 'Poke MuMu';

const title = '모든 기술 목록';

const description =
  '포켓몬 모든 기술 목록입니다. 이름으로 검색하거나 타입·분류, 위력·명중·PP를 기준으로 찾아볼 수 있습니다.';

const url = '/move/all';

// 라우트 page.tsx가 내보낸다. 검색·필터·정렬·페이지 쿼리가 달라도 검색 엔진에는 /move/all 하나로 알린다 (canonical)
const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_NAME,
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: { card: 'summary', title, description },
};

export { metadata };
