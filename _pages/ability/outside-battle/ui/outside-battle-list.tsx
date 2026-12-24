import { cn } from '@/_shared/lib/cn';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';

import type { OutsideBattleAbility } from '../model/outside-battle-ability';

interface OutsideBattleListProps {
  abilities: readonly OutsideBattleAbility[];
}

// 머리글과 줄이 함께 쓰는 두 칸(특성 · 효과). 줄마다 grid가 따로라 같은 너비를 써야 칸이 맞는다.
// 8rem: 가장 긴 이름(타오르는불꽃·마그마의무장, 약 79px) + 좌우 여백 24px 아래로는 줄지 않는다
const COLUMNS_CLASS_NAME = cn(
  'grid grid-cols-[minmax(8rem,1fr)_minmax(0,3fr)] items-center *:px-3',
);

// 선은 줄 위쪽의 1px(pt-px) 자리에 그린다 (첫 줄의 선이 머리글 아래 선이 된다).
// 링크 바깥이라 길게 눌러 줄이 확대될 때 선이 딸려 오지 않는다. 폭은 글자에 맞춘다 (inset-x-3 = 칸의 px-3)
const ITEM_CLASS_NAME = cn(
  'relative pt-px',
  'before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-border',
  // hover하거나 키보드로 고른 줄의 위 선(자기 선)과 아래 선(바로 다음 줄의 선)을 숨긴다
  'hover:before:hidden has-[a:focus-visible]:before:hidden',
  '[@media(hover:hover)]:[:hover+&]:before:hidden [:has(a:focus-visible)+&]:before:hidden',
);

/**
 * 특성 · 효과 목록. 줄 전체가 특성 상세로 가는 링크 하나다.
 * -mx-3: 글자는 섹션 제목과 같은 위치에서 시작하고, hover 배경만 좌우로 12px 나온다 (칸의 px-3과 같은 값)
 */
export function OutsideBattleList({ abilities }: OutsideBattleListProps) {
  return (
    <div className="-mx-3">
      {/* 눈으로 보는 머리글. 목록에서는 칸과 이어지지 않으므로 화면 낭독기에는 읽히지 않게 한다 */}
      <div
        aria-hidden
        className={cn(
          COLUMNS_CLASS_NAME,
          'h-9 text-sm font-medium text-foreground/70',
        )}
      >
        <span>특성</span>
        <span>효과</span>
      </div>
      <ul>
        {abilities.map(({ identifier, name, effect }) => (
          <li key={identifier} className={ITEM_CLASS_NAME}>
            <IntentPrefetchLink
              href={`/ability/${identifier}`}
              className="block rounded-lg outline-none hover:bg-muted/70 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {/* 여백은 링크가 아니라 안쪽 div에 준다: iOS Safari는 길게 누르면 링크 안의 내용만 확대하므로
                  링크에 주면 여백이 빠진 채 확대된다 */}
              <div className={cn(COLUMNS_CLASS_NAME, 'py-3 text-md')}>
                <span className="font-medium whitespace-nowrap">{name}</span>
                <span className="leading-snug text-pretty break-keep">
                  {effect}
                </span>
              </div>
            </IntentPrefetchLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
