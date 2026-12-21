'use client';

import { HouseIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/_shared/ui/sidebar';
import { cn } from '@/_shared/lib/cn';

// 섹션 입구만 둔다. 섹션 안의 페이지는 각 허브가 맡는다 (게임은 /game을 만들 때 더한다)
const data: { title: string; url: string; icon: React.ReactNode }[] = [
  { title: '홈', url: '/', icon: <HouseIcon className="size-5" /> },
];

export default function NavHome() {
  const pathname = usePathname();

  const isMenuButtonActive = (url: string) => pathname === url;

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu className="gap-1.5">
          {data.map(({ title, url, icon }) => (
            <SidebarMenuItem key={title}>
              <SidebarMenuButton
                isActive={isMenuButtonActive(url)}
                className={cn('[&_svg]:size-5 text-foreground/70')}
                render={
                  <Link href={url}>
                    {icon}
                    <span>{title}</span>
                  </Link>
                }
              />
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
