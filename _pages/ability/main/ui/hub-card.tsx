import Link from 'next/link';

import { cn } from '@/_shared/lib/cn';

interface HubCardProps {
  href: string;
  title: string;
  // 카드 폭에서 한 줄에 들어가게 짧게 적는다
  description: string;
  // 그 페이지의 내용 일부 (사진 또는 컴포넌트). 상자 안의 배치는 카드마다 다르게 해도 된다
  children: React.ReactNode;
}

// 하위 페이지 카드: 회색 상자 안의 미리보기 + 아래에 페이지 이름·설명. 카드 전체가 링크 하나다
// 상자의 비율·모서리·배경은 게임별 도감(/pokedex/game)의 카드와 같다
export function HubCard({ href, title, description, children }: HubCardProps) {
  return (
    <Link href={href} className="group flex flex-col outline-none">
      {/* 미리보기 글자는 링크 이름으로 읽히지 않게 한다 (화면 낭독기는 페이지 이름과 설명만 읽는다)
          ring: 배경색 내용이 상자의 끝에 닿아도 상자가 보이게 한다 */}
      <div
        aria-hidden
        className={cn(
          'relative aspect-8/5 overflow-hidden rounded-2xl bg-muted/70 ring-1 ring-foreground/10 group-hover:scale-104 transition-transform duration-200',
          'group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50',
        )}
      >
        {children}
      </div>
      <div className="flex flex-col gap-0.5 break-keep py-4">
        <span className="text-lg font-medium underline-offset-4 group-hover:underline">
          {title}
        </span>
        <span className="text-md text-foreground/70">{description}</span>
      </div>
    </Link>
  );
}
