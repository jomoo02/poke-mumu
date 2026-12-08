const PAGE_TITLE = '기술';

interface MoveHubLink {
  href: string;
  title: string;
  description: string;
}

// 허브에 보이는 하위 페이지. 만든 페이지만 넣는다 (계획: docs/decisions/2026-12-04-move-section-routes.md)
const MOVE_HUB_LINKS: MoveHubLink[] = [
  {
    href: '/move/all',
    title: '모든 기술',
    description:
      '모든 기술을 이름으로 검색하고 타입·분류, 위력·명중·PP로 찾아봐요',
  },
];

export type { MoveHubLink };

export { PAGE_TITLE, MOVE_HUB_LINKS };
