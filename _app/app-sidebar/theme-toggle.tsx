'use client';

import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';

import { SidebarMenuButton } from '@/_shared/ui/sidebar';
import { cn } from '@/_shared/lib/cn';

// 사이드바 맨 아래 테마 바꾸기. 글자·아이콘은 html의 dark 클래스로 고르므로 첫 화면에서 깜빡이지 않는다
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // theme이 'system'이어도 지금 보이는 테마(resolvedTheme)의 반대로 바꾼다
  const handleClick = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <SidebarMenuButton
      className={cn('[&_svg]:size-5 text-foreground/70')}
      onClick={handleClick}
    >
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
      <span>
        <span className="dark:hidden">다크 모드</span>
        <span className="hidden dark:inline">라이트 모드</span>
      </span>
    </SidebarMenuButton>
  );
}
