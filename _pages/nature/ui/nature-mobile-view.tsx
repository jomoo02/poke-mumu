import { cn } from '@/_shared/lib/cn';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/_shared/ui/tabs';

import NatureNameTable from './nature-name-table';
import NatureStatTable from './nature-stat-table';

// 바꾸는 순간 고르지 않은 표가 한 프레임 남아 두 표가 위아래로 쌓이므로 바로 숨긴다.
// inert는 고르지 않은 표에 곧바로 붙는다. data-ending-style은 한 프레임 늦게 풀려, 빨리 되돌리면 빈 화면이 된다.
// inert: 변형은 쓰지 않는다: 조상(서랍이 열린 페이지)이 inert여도 숨겨진다
const CONTENT_CLASS_NAME = cn('[[inert]]:hidden');

// 모바일(md 미만): 두 표를 이으면 길어서 [능력치 보정 | 언어별 이름] 탭으로 하나씩 보여 준다.
// 고른 탭은 URL에 남기지 않는다: 데스크탑에는 탭이 없어 주소가 뜻을 갖지 않는다
export default function NatureMobileView({
  className,
}: {
  className?: string;
}) {
  return (
    <Tabs defaultValue="stat" className={cn('gap-6', className)}>
      <div className="border-b w-full">
        <TabsList
          className="group-data-horizontal/tabs:h-11 px-0"
          variant={'line'}
        >
          <TabsTrigger
            value="stat"
            className="cursor-pointer before:absolute before:inset-x-0 before:-inset-y-1"
          >
            능력치 보정
          </TabsTrigger>
          <TabsTrigger
            value="name"
            className="cursor-pointer before:absolute before:inset-x-0 before:-inset-y-1"
          >
            언어별 이름
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="stat" className={CONTENT_CLASS_NAME}>
        <NatureStatTable />
      </TabsContent>
      <TabsContent value="name" className={CONTENT_CLASS_NAME}>
        <NatureNameTable />
      </TabsContent>
    </Tabs>
  );
}
