# poke-mumu

포켓몬 관련 모든 정보를 보여주는 웹
Next.js 16.3 (App Router, Cache Component, Partial Prefetching), Tailwind CSS, Supabase

## 코드 스타일

- TypeScript 'any' 타입 금지
- CSS: Tailwind 유틸리티 클래스 사용, 커스텀 CSS 파일 금지
  - 예외: 여러 페이지가 함께 쓰는 클래스는 `app/globals.css`에 `@utility`로 둔다 (아래 "페이지 레이아웃")

## 페이지 레이아웃

특성·성격에 적용했다. 다른 섹션(기술·도감 등)은 아직 `_shared/ui/page-layout`을 쓴다.

- 폭·바깥 여백·제목 아래 간격과 제목 모양은 `globals.css`의 전역 클래스를 태그에 직접 쓴다: `page-container`, `page-title`(h1), `section-title`(h2)
- 전역 클래스 밖에서도 쓰는 값만 CSS 변수로 둔다 (예: `--page-padding-top`, 목차 위치도 쓴다)
- 페이지 폭·제목 스타일을 나누려고 `layout.tsx`나 TS 클래스 상수를 새로 만들지 않는다
- 간격은 부모의 `gap`이 기본이다. 여러 개가 같은 간격이면 `div`로 묶어 `gap`을 준다
- 한 곳만 더 벌릴 때는 페이지에서 그 요소에 `mt-4`(+16px)나 `mt-6`(+24px)을 더한다 (예: 특성 상세의 머리말 ↔ 본문)
  - `mt-0`이나 음수로 줄이지 않는다. 줄여야 하면 부모의 `gap`을 고친다
  - 전역 클래스와 공용 컴포넌트에는 `mt-*`를 넣지 않는다

| 어디 | 간격 |
|---|---|
| 페이지 제목 ↔ 설명 | `gap-3` |
| 페이지 제목 ↔ 바로 오는 내용 (검색창, 목록) | `gap-6` (`page-container`에 들어 있음) |
| 페이지 제목·머리말 ↔ 첫 섹션(h2) | `gap-6` + 섹션(묶음)에 `mt-4` = 40px |
| 섹션 ↔ 섹션 | `gap-12` |
| 섹션 안 (섹션 제목 ↔ 내용, 툴바 ↔ 목록) | `gap-6` (모바일도 같다) |
| 섹션 제목 ↔ 설명 (설명이 있을 때만 `div`로 묶는다) | `gap-2` |
| 소제목(h3) ↔ 그 내용 | `gap-4` |
| 카드 격자 | `gap-4 md:gap-6` |

## 표

배틀 밖 특성·성격에 적용했다. 다른 표(기술·도감 등)는 아직이다. `_shared/ui/data-table-v2`를 쓴다.

- 머리글: 높이는 `h-10.5`(공용 표의 기본값), `rounded-lg`, `bg-muted/70`
- 본문 줄 hover: `rounded-lg`, `bg-muted/70`. 링크가 없는 표에도 둔다
- 첫 칸에도 왼쪽 여백을 둔다
- 링크는 줄 전체가 아니라 이름이나 아이콘에만 건다. 모바일에서 카드로 바뀌면 카드 전체가 링크다
- 링크 카드의 hover는 `bg-muted`

## 구조

FSD v2.1 기반. 이관 중이며 새 코드는 `_` 레이어에 작성한다.
예전 폴더(`shared/`, `entities/`, `features/`, `views/`, `app/pages/`)는 이관이 끝나면 삭제한다.

- `_app`: 전역 설정, provider
- `_pages`: 라우트별 페이지. 페이지 전용 api·model·ui는 여기에 둔다
- `_features`: 2곳 이상에서 쓰는 사용자 동작
- `_entities`: 2곳 이상에서 쓰는 도메인 모델 (ability, poke, type …)
- `_shared`: 비즈니스 로직 없는 인프라 (ui, lib, api, config)
- `app/`: Next.js 라우트. `_pages`의 페이지를 연결만 한다
  - 예외: `app/(app)/@breadcrumb` 슬롯 페이지는 `_shared/ui/breadcrumb`로 직접 조립한다.
    이름 조회는 본문이 부르는 `'use cache'` 함수를 같은 인자로 부른다 (엔티티면 엔티티, 페이지 전용이면 그 페이지의 `index.server.ts`)

### import 규칙

- 아래 레이어만 import한다: `_app` → `_pages` → `_features` → `_entities` → `_shared`
- slice 외부에서는 public API(`index.ts`, `index.server.ts`)로만 import한다
- 같은 레이어의 slice끼리 import하지 않는다
- 엔티티 간 예외는 `@x`로만 허용한다: type → poke, type → move, damage-class → move
  (다른 엔티티의 base 모델에 포함되는 경우). 새 `@x`는 이유를 주석으로 남긴다

### 엔티티

- 명사 자체의 데이터·규칙 → 그 명사의 엔티티 (예: ability, type)
- `poke_X` 관계(poke_ability 등)는 관계만의 속성에 코드 규칙이 있고 2곳 이상에서 쓰일 때
  `_entities/poke/model/poke-x`에 둔다. 한 페이지에서만 쓰면 페이지에 둔다
- 관계 자체의 규칙이 크면 별도 slice로 둔다 (learnset, evolution)
- 외래키만 있는 연결 테이블은 엔티티로 만들지 않는다
- 여러 엔티티를 함께 쓰는 조합은 페이지에서 한다

### 파일

- `index.ts`: 클라이언트에서도 안전한 public API (model, ui)
- `index.server.ts`: `import 'server-only'` + 서버 전용 api (`'use cache'` 조회)
- model·lib: 함께 쓰는 파일이 2개 이상이면 폴더로 묶는다 (테스트·fixture 포함): `x/x.ts`, `x/x.test.ts`, `x/index.ts`
- ui: 함께 쓰는 컴포넌트 묶음은 테스트가 없어도 폴더로 묶을 수 있다
- 파일 이름은 도메인 이름으로 짓는다 (`types.ts`, `utils.ts` 대신 `poke-label.ts`)
- 여러 테스트가 함께 쓰는 테스트용 데이터 생성 함수는 `x.fixture.ts`로 짓고 테스트에서만 import한다
  (예: `_pages/move/list/model/move.fixture.ts`)

## 중요 사항

- .env, .env.local 파일 절대 커밋하지 마세요
