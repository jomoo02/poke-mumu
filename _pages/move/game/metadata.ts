import type { Metadata } from 'next';

const SITE_NAME = 'Poke MuMu';

const title = '게임별 기술';

const description =
  '포켓몬 게임마다 쓸 수 있는 기술 목록입니다. 게임을 골라 그 게임의 기술을 찾아볼 수 있습니다.';

const url = '/move/game';

// 라우트 page.tsx가 내보낸다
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
