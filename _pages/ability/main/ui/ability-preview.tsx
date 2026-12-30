import type { Ability } from '@/_entities/ability';

interface AbilityPreviewProps {
  abilities: readonly Pick<Ability, 'identifier' | 'nameKo' | 'flavorText'>[];
}

// '모든 특성' 미리보기: 그 페이지의 특성 카드를 작게 쌓는다. 페이지 모양이 정해지면 사진(PreviewPhoto)으로 바꾼다
export function AbilityPreview({ abilities }: AbilityPreviewProps) {
  return (
    <div className="@container absolute inset-y-0 left-0 aspect-1200/630">
      {/* 사진처럼 어느 폭에서나 같은 구도로 커지고 작아진다. 400×210 크기로 생각하고 그린다:
          폭이 400px일 때 간격 1단위 = 4px, text-sm = 14px */}
      <div className="flex h-full flex-col gap-3 px-6 pt-6 [--spacing:1cqw] [--text-sm:3.5cqw]">
        {abilities.map((ability) => (
          <div
            key={ability.identifier}
            className="rounded-2xl bg-card px-4 py-3 text-sm ring-1 ring-foreground/5"
          >
            <div className="font-medium">{ability.nameKo}</div>
            <div className="truncate text-foreground/70">
              {ability.flavorText}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
