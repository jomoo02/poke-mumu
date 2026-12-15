'use client';

import { BookIcon, DiscIcon, PillIcon, SmileIcon } from 'lucide-react';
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
  {
    title: '도감',
    url: '/pokedex',
    icon: <BookIcon className="size-5" />,
  },
  {
    title: '특성',
    url: '/ability',
    icon: <PillIcon className="size-5" />,
  },
  { title: '기술', url: '/move', icon: <DiscIcon className="size-5" /> },
  { title: '성격', url: '/nature', icon: <SmileIcon className="size-5" /> },
];

export default function NavMain() {
  const pathname = usePathname();

  const isMenuButtonActive = (url: string) =>
    pathname ? pathname.startsWith(url) : false;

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
