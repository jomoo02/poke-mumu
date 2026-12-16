// 브레드크럼 막대. 레이아웃이 늘 그리고, 안의 내용만 @breadcrumb 슬롯이 바꾼다 (app/(app)/layout.tsx)
// 틀이 이동 중에도 그대로 남아, 부모 단계가 먼저 보이고 이름만 바뀐다. 본문(PageLayoutContainer) 여백과 맞추지 않는다
// - 1280 이상: 헤더 자리에 늘 있는 sticky 막대 (높이 56px = --header-height, app/layout.tsx)
// - 1280 미만: 헤더 아래에서 본문과 함께 스크롤. 높이는 브레드크럼이 정해, 슬롯이 비면 0
// 비었는지를 CSS(:empty·:has)로 가리지 않는다: 이동한 뒤에도 이전 화면의 슬롯이 숨긴 채(display: none) 남아 있어서다
export default function AppBreadcrumbBar({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-slot="app-breadcrumb"
      className="z-40 w-full bg-background xl:sticky xl:top-0"
    >
      <div className="flex min-w-0 items-center px-4 sm:px-6 xl:h-14 [&>nav]:pt-3 xl:[&>nav]:py-0">
        {children}
      </div>
    </div>
  );
}
