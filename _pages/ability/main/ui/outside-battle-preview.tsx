// 사진에 담을 예시. 실제 페이지(_pages/ability/outside-battle)의 데이터와 이어져 있지 않다
const PREVIEW_ROWS = [
  { name: '불꽃몸', effect: '알의 부화 걸음 수 감소' },
  { name: '픽업', effect: '배틀 후 일정 확률로 도구를 주움' },
  { name: '점착', effect: '낚시를 했을 때 낚싯대를 무는 확률 증가' },
  { name: '싱크로', effect: '성격이 같은 야생 포켓몬과 만날 확률 증가' },
];

// '배틀 밖에서 효과가 있는 특성' 사진의 원본. 500×262.5로 그리고 2.4배로 찍으면 1200×630이다.
// 화면에는 찍은 사진(public/preview/ability-outside-battle-*.png)을 쓰고 이 컴포넌트는 그리지 않는다.
// 줄 높이·글자는 실제 표(outside-battle-table.tsx)와 같다. 특성 열만 실제 표의 가장 좁은 너비(8rem)보다 조금 좁다.
// 마지막 줄은 글자가 절반쯤 잘리게 둔다: 표가 아래로 더 이어진다는 표시다
export function OutsideBattlePreview() {
  return (
    <div className="h-[262.5px] w-125 overflow-hidden bg-background">
      <div className="h-full bg-muted/70 pt-10.5 pl-11">
        <div className="h-full rounded-tl-2xl bg-background pt-5 pl-5 ring-1 ring-foreground/5">
          <div className="grid h-10.5 w-3xl grid-cols-[7.5rem_1fr] items-center rounded-lg bg-muted/70 text-sm font-medium text-foreground/70">
            <span className="px-3">특성</span>
            <span className="px-3">효과</span>
          </div>
          {PREVIEW_ROWS.map(({ name, effect }) => (
            <div
              key={name}
              className="grid w-3xl grid-cols-[7.5rem_1fr] border-b text-md leading-snug"
            >
              <span className="p-3 font-medium">{name}</span>
              <span className="p-3">{effect}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
