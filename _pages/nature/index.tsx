import NatureDesktopView from './ui/nature-desktop-view';
import NatureMobileView from './ui/nature-mobile-view';

// 성격 (/nature): 능력치 표와 언어별 이름 표. md 이상은 모두 보여 주고, md 미만은 탭으로 하나씩 보여 준다
export default function NaturePage() {
  const description1 =
    '포켓몬 능력치에 영향을 미치는 요소로, 총 25가지의 성격 (상승 1.1배, 하락 0.9배)';

  return (
    <div className="page-container">
      <header className="flex flex-col gap-3">
        <h1 className="page-title">성격</h1>
        <p className="max-w-[95%] break-keep text-foreground/70 sm:text-balance md:max-w-[85%]">
          {description1}
        </p>
      </header>
      {/* 데스크탑은 섹션 제목(h2)이 먼저 와서 16px 더 벌린다. 모바일은 바로 탭이라 그대로 둔다 */}
      <NatureDesktopView className="mt-4 max-md:hidden" />
      <NatureMobileView className="md:hidden" />
    </div>
  );
}
