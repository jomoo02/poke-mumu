// 브레드크럼 막대. 레이아웃이 늘 그리고, 안의 내용만 @breadcrumb 슬롯이 바꾼다 (app/(app)/layout.tsx)
// 틀이 이동 중에도 그대로 남아, 부모 단계가 먼저 보이고 이름만 바뀐다. 본문(PageLayoutContainer) 여백과 맞추지 않는다
// 고정하지 않고 본문과 함께 스크롤한다. 고정되는 것은 1280 이상은 사이드바, 1280 미만은 헤더다
// - 1280 이상: 높이 56px (사이드바 로고 줄과 같은 높이)
// - 1280 미만: 헤더 아래. 높이는 브레드크럼이 정해, 슬롯이 비면 0
// 비었는지를 CSS(:empty·:has)로 가리지 않는다: 이동한 뒤에도 이전 화면의 슬롯이 숨긴 채(display: none) 남아 있어서다
export default function AppBreadcrumbBar({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-slot="app-breadcrumb"
      className="w-full px-4 sm:px-6 xl:w-[calc(100%-48px)] mx-auto max-w-368"
    >
      <div className="flex min-w-0 items-center xl:h-14 [&>nav]:pt-3 xl:[&>nav]:py-0">
        {children}
      </div>
    </div>
  );
}
