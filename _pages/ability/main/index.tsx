import Link from 'next/link';

// 특성 섹션 허브 (/ability). 하위 페이지로 연결만 한다. 조회가 없어 에러 경계를 두지 않는다
// 지금은 모양 없이 링크만 둔다 (나중에 다듬는다)
export default function AbilityMainPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">특성</h1>
      <section
        aria-labelledby="ability-list"
        className="mt-4 flex flex-col gap-6"
      >
        <h2 className="section-title" id="ability-list">
          목록
        </h2>
        <ul>
          <li>
            <Link href="/ability/all">모든 특성</Link>
          </li>
          <li>
            <Link href="/ability/outside-battle">
              배틀 밖에서 효과가 있는 특성
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
