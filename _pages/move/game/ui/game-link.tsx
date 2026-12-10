import Link from 'next/link';

interface GameLinkProps {
  href: string;
  name: string;
}

// 설명 없는 한 줄 링크 (허브와 같은 모양). 높이 44 이상, 긴 이름은 단어 단위로 줄바꿈
export default function GameLink({ href, name }: GameLinkProps) {
  return (
    <Link
      href={href}
      className="flex min-h-10 text-lg font-medium tracking-tight break-keep underline-offset-2 [@media(hover:hover)]:hover:underline"
    >
      {name}
    </Link>
  );
}
