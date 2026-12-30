import type { Metadata } from 'next';
import { Geist, Geist_Mono, Inter } from 'next/font/google';
import localFont from 'next/font/local';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

import { ThemeProvider } from './providers/theme';

import './globals.css';

import { cn } from '@/src/shared/lib/cn';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const suit = localFont({
  src: '../public/fonts/SUIT-Variable.woff2',
  display: 'swap',
  variable: '--font-suit',
  weight: '100 900',
});

const suite = localFont({
  src: '../public/fonts/SUITE-Variable.woff2',
  display: 'swap',
  variable: '--font-suite',
  weight: '100 900',
});

const eliceDxNeolit = localFont({
  variable: '--font-elice',
  src: [
    {
      path: '../public/fonts/EliceDXNeolli-Bold.ttf',
      weight: '900',
      style: 'bold',
    },
    {
      path: '../public/fonts/EliceDXNeolli-Light.ttf',
      weight: '100',
      style: 'light',
    },
    {
      path: '../public/fonts/EliceDXNeolli-Medium.ttf',
      weight: '400',
      style: 'medium',
    },
  ],
});

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// 프로덕션(Vercel)에서는 배포 도메인을 자동 사용, 로컬에서는 NEXT_PUBLIC_BASE_URL.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : (process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000');

const SITE_NAME = '포케무무';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // 페이지에는 title만 적는다. 탭 제목 뒤에 사이트 이름이 붙고, title이 없는 페이지는 사이트 이름만 나온다
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: '포케무무는 포켓몬의 다양한 데이터를 제공합니다.',
  // 공유 카드의 title·description은 여기에 적지 않는다. 비워 두면 Next가 페이지의 값으로 채운다.
  // 페이지에서 openGraph를 따로 쓰면 아래 값이 합쳐지지 않고 통째로 바뀐다
  openGraph: { siteName: SITE_NAME, locale: 'ko_KR', type: 'website' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={cn(
        // eliceDxNeolit.variable,
        suite.variable,
        suit.variable,
        'font-sans',
        inter.variable,
        // 헤더 높이. body 끝에 포털로 그려지는 모바일 메뉴도 읽어야 해서 html에 둔다
        // 1280 이상은 고정된 헤더가 없어 0이다: 표 머리글은 화면 맨 위에 붙고, 브레드크럼은 본문과 함께 스크롤된다
        '[--header-height:calc(--spacing(14))] xl:[--header-height:0px]',
        // 스크롤바 자리를 늘 비워 둔다. 모달(메뉴·시트)이 스크롤을 잠가도, 짧은 페이지로 이동해도
        // 스크롤바가 생겼다 사라지며 화면이 좌우로 움직이지 않게 (오버레이 스크롤바 환경은 영향 없음)
        'scrollbar-gutter-stable',
      )}
    >
      <body className={`antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* URL 쿼리 상태(nuqs). 어댑터 자체는 searchParams를 읽지 않아 정적 셸에 영향이 없다 */}
          <NuqsAdapter>{children}</NuqsAdapter>
        </ThemeProvider>
      </body>
    </html>
  );
}
