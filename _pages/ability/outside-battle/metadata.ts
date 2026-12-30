import type { Metadata } from 'next';

// 라우트 page.tsx가 내보낸다. 사이트 이름과 공유 카드 공통값은 app/layout.tsx에 있다
// openGraph를 쓰면 app/layout.tsx의 공통값이 통째로 바뀌므로 siteName·locale·type도 함께 적는다
const metadata: Metadata = {
  title: '배틀 밖에서 효과가 있는 특성',
  description:
    '알 부화, 도구, 낚시, 야생 포켓몬과의 만남에 영향을 주는 포켓몬 특성 목록입니다. 불꽃몸, 픽업, 싱크로 등 특성별 효과를 볼 수 있습니다.',
  alternates: { canonical: '/ability/outside-battle' },
  openGraph: {
    siteName: '포케무무',
    locale: 'ko_KR',
    type: 'website',
    // 특성 허브(/ability)의 카드와 같은 사진
    images: [
      {
        url: '/preview/ability-outside-battle-light.png',
        width: 1200,
        height: 630,
        alt: '배틀 밖에서 효과가 있는 특성과 효과를 정리한 표',
      },
    ],
  },
};

export { metadata };
