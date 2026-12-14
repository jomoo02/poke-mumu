import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';

import { PAGE_TITLE } from './config';
import { LinkItem, LinkItemTitle } from './ui/link-item';
import { buttonVariants } from '@/_shared/ui/button';
import Link from 'next/link';
import { cn } from '@/shared/lib/cn';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/_shared/ui/card';

export { default as MoveBreadcrumb } from './ui/page-breadcrumb';

// 기술 섹션 허브 (/move). 하위 페이지로 연결만 한다. 조회가 없어 에러 경계를 두지 않는다
export default function MoveMainPage() {
  return (
    <PageLayoutContainer>
      <PageLayoutHeaderTitle>{PAGE_TITLE}</PageLayoutHeaderTitle>
      <PageLayoutSection className="mt-0">
        {/* <HubLinkList links={MOVE_HUB_LINKS} /> */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3  gap-4 sm:gap-6">
          <LinkItem href={'/move/all'}>
            <LinkItemTitle>모든 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game'}>
            <LinkItemTitle>게임별 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>언어별 이름</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>기술 변경 사항</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>기술 머신</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>NPC 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>성질별 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>특별한 기술</LinkItemTitle>
          </LinkItem>
        </div>
        {/* <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle>기술 탐색</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-y-3">
              <LinkItem href={'/move/all'}>
                <LinkItemTitle>모든 기술</LinkItemTitle>
              </LinkItem>
              <LinkItem href={'/move'} disabled>
                <LinkItemTitle>언어별 이름</LinkItemTitle>
              </LinkItem>
              <LinkItem href={'/move'} disabled>
                <LinkItemTitle>기술 변경 사항</LinkItemTitle>
              </LinkItem>
            </CardContent>
          </Card>
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle>게임별 기술</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-y-3">
              <LinkItem href={'/move/game/scarlet-violet'}>
                <LinkItemTitle>스칼렛·바이올렛 버전</LinkItemTitle>
              </LinkItem>

              <LinkItem href={'/move/game/sword-shield'}>
                <LinkItemTitle>소드·실드 버전</LinkItemTitle>
              </LinkItem>
              <LinkItem href={'/move/game/ultra-sun-ultra-moon'}>
                <LinkItemTitle>울트라썬·울트라문 버전</LinkItemTitle>
              </LinkItem>
            </CardContent>
            <CardFooter>
              <Link
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'w-full ',
                )}
                href={'/move/game'}
              >
                모두 보기
              </Link>
            </CardFooter>
          </Card>
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle>기술머신</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-y-3">
              <LinkItem href={'/move/game/scarlet-violet'} disabled>
                <LinkItemTitle>스칼렛·바이올렛 버전</LinkItemTitle>
              </LinkItem>
       
              <LinkItem href={'/move/game/sword-shield'} disabled>
                <LinkItemTitle>소드·실드 버전</LinkItemTitle>
              </LinkItem>
              <LinkItem href={'/move/game/ultra-sun-ultra-moon'} disabled>
                <LinkItemTitle>울트라썬·울트라문 버전</LinkItemTitle>
              </LinkItem>
            </CardContent>
            <CardFooter>
              <Link
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'w-full ',
                  'opacity-50 pointer-events-none',
                )}
                href={'/move/game'}
              >
                모두 보기
              </Link>
            </CardFooter>
          </Card>
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle>NPC 기술</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-y-3">
              <LinkItem href={'/move/game/scarlet-violet'} disabled>
                <LinkItemTitle>스칼렛·바이올렛 버전</LinkItemTitle>
              </LinkItem>
   
              <LinkItem href={'/move/game/sword-shield'} disabled>
                <LinkItemTitle>소드·실드 버전</LinkItemTitle>
              </LinkItem>
              <LinkItem href={'/move/game/ultra-sun-ultra-moon'} disabled>
                <LinkItemTitle>울트라썬·울트라문 버전</LinkItemTitle>
              </LinkItem>
            </CardContent>
            <CardFooter>
              <Link
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'w-full ',
                  'opacity-50 pointer-events-none',
                )}
                href={'/move/game'}
              >
                모두 보기
              </Link>
            </CardFooter>
          </Card>
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle>성질별 기술</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-y-3">
              <LinkItem href={'/move/game/scarlet-violet'} disabled>
                <LinkItemTitle>소리</LinkItemTitle>
              </LinkItem>
  
              <LinkItem href={'/move/game/sword-shield'} disabled>
                <LinkItemTitle>펀치</LinkItemTitle>
              </LinkItem>
              <LinkItem href={'/move/game/ultra-sun-ultra-moon'} disabled>
                <LinkItemTitle>베기</LinkItemTitle>
              </LinkItem>
            </CardContent>
            <CardFooter>
              <Link
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'w-full ',
                  'opacity-50 pointer-events-none',
                )}
                href={'/move/game'}
              >
                모두 보기
              </Link>
            </CardFooter>
          </Card>
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle>특별한 기술</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-y-3">
              <LinkItem href={'/move/game/scarlet-violet'} disabled>
                <LinkItemTitle>Z기술</LinkItemTitle>
              </LinkItem>
       
              <LinkItem href={'/move/game/sword-shield'} disabled>
                <LinkItemTitle>다이맥스 기술</LinkItemTitle>
              </LinkItem>
              <LinkItem href={'/move/game/ultra-sun-ultra-moon'} disabled>
                <LinkItemTitle>파트너 기술</LinkItemTitle>
              </LinkItem>
            </CardContent>
            <CardFooter>
              <Link
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'w-full ',
                  'opacity-50 pointer-events-none',
                )}
                href={'/move/game'}
              >
                모두 보기
              </Link>
            </CardFooter>
          </Card>
        </div> */}
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
