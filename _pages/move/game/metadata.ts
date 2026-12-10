import type { Metadata } from 'next';

import { getVersionGroup } from '@/_entities/version-group/index.server';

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

// 게임 하나의 기술 목록 (/move/game/[versionGroup])
const generateGameMoveMetadata = async ({
  params,
}: {
  params: Promise<{ versionGroup: string }>;
}): Promise<Metadata> => {
  const { versionGroup } = await params;
  const game = await getVersionGroup(versionGroup);

  if (!game) {
    return {};
  }

  const gameTitle = `${game.nameKo} 기술`;
  const gameDescription = `포켓몬 ${game.nameKo}에서 쓸 수 있는 기술 목록입니다. 타입·분류·위력·명중·PP로 찾아볼 수 있습니다.`;
  const gameUrl = `/move/game/${game.identifier}`;

  return {
    title: gameTitle,
    description: gameDescription,
    alternates: { canonical: gameUrl },
    openGraph: {
      title: gameTitle,
      description: gameDescription,
      url: gameUrl,
      siteName: SITE_NAME,
      locale: 'ko_KR',
      type: 'website',
    },
    twitter: { card: 'summary', title: gameTitle, description: gameDescription },
  };
};

export { generateGameMoveMetadata };
