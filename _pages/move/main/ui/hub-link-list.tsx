import Link from 'next/link';
import { ChevronRightIcon } from 'lucide-react';

import type { MoveHubLink } from '../config';

interface HubLinkListProps {
  links: MoveHubLink[];
}

// 하위 페이지 목록. 항목 전체가 링크다 (제목 + 설명 한 줄, 오른쪽 화살표)
export default function HubLinkList({ links }: HubLinkListProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="flex h-full items-center gap-3 rounded-xl border p-4 transition-colors outline-none hover:bg-muted/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-base font-medium">{link.title}</span>
              <span className="break-keep text-md text-foreground/70">
                {link.description}
              </span>
            </div>
            <ChevronRightIcon
              aria-hidden
              className="size-5 shrink-0 text-foreground/70"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
