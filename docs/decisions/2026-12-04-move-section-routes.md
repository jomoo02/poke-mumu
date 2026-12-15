# move 섹션 경로 구성 (2026-12-04)

> 2026-12-15: 사이트 경로를 "게임이 앞"으로 바꿨다. 이 문서의 게임별 경로(`/move/game/…`, `/move/machine/…`)와 버린 안 "별도 게임 경로 `/game/[versionGroup]/move…`"는 뒤집혔다 → [사이트 경로 구조](2026-12-15-site-routes-game-first.md)

처음에는 `/move`(모든 기술 목록)와 `/move/[identifier]`(기술 상세)뿐이었다.
`/move`를 허브로 바꾸고, 기존 목록은 `/move/all`로 옮겼다.

## 선택: 경로는 페이지를 만들 때 확정한다 (2026-12-07)

기술머신·기술 NPC를 게임 아래에 둘지, 따로 입구를 둘지 정하지 못했다.
그래서 **지금 쓰는 페이지만 경로를 확정**하고, 나머지는 후보로 둔다. 페이지를 만들 때 이 문서의 후보를 보고 정한다.
허브(`/move`)도 만든 페이지만 보여 준다.

### 확정 (만든 페이지)

| 경로 | 페이지 |
|---|---|
| `/move` | 허브 |
| `/move/all` | 모든 기술 목록 (기존 `/move`. `/move?쿼리`는 `/move/all`로 리다이렉트) |
| `/move/[identifier]` | 기술 상세 |

### 후보 (만들 페이지와 유력 경로)

| 경로 | 페이지 | 데이터 |
|---|---|---|
| `/move/game/[versionGroup]` | 버전별 기술 목록 | 있음. 레전즈 아르세우스·Z-A는 별도 테이블, 챔피언스는 `version_move`(23)에 패치·사용 가능 기간과 함께 (2026-12-10) |
| `/move/game/[versionGroup]/machine` | 기술머신·비전머신·기술레코드 | 목록 있음. 입수 장소·가격 없음 |
| `/move/game/[versionGroup]/tutor` | 기술 NPC | 목록 있음(레츠고 누락). 장소·비용 없음 |
| `/move/language` | 언어별 기술 이름 | 한·영·일만 있음 |
| `/move/field` | 배틀 밖에서 쓰는 기술 (달콤한향기 등) | 없음. 새 테이블 필요 |
| `/move/property/[property]` | 성질별 (소리·펀치·베기 등 9종) | 있음 |
| `/move/change` | 버전별 변경점 | 있음 |
| `/move/z-move` | Z기술 | 일부 |
| `/move/max-move` | 다이맥스기술·거다이맥스기술 | 일부 |

- 위 고정 경로 이름은 현재 기술 identifier와 겹치지 않는다(2026-12-03 확인). 기술을 추가할 때도 확인한다.
- "특별한 효과" 대신 **"배틀 밖에서 쓰는 기술"** 로 부른다. 배틀 중 추가효과와 헷갈리지 않게 한다.

## 유력안: 버전별 페이지는 `/move/game/[versionGroup]/…` (미확정)

(2026-12-10: **종류가 앞**으로 정했다. `/move/game/[vg]`, `/move/machine/[vg]`, `/move/tutor/[vg]`와 각 고르기 페이지 `/move/game`·`/move/machine`·`/move/tutor`. 챔피언스를 따로 두는 것은 보류(그동안 게임 목록에서 뺀다). 아래 "버전을 앞에 둔다"와 버린 안의 "페이지 종류를 앞에"는 뒤집혔다 → [게임별 기술 목록·기술머신·NPC 기술과 허브 구성](2026-12-10-move-version-list.md))

### 남은 고민: 기술머신·기술 NPC의 입구 (2026-12-07)
- NPC는 23개 게임 중 15개 정도에만 있어, 게임 탭으로만 들어가면 빈 탭을 만난다. 그래서 NPC → 게임 순서의 입구를 따로 두고 싶다.
- NPC만 따로 두면 기술머신의 기준이 애매해진다.
- 검토한 안: 실제 페이지는 게임 아래(`/move/game/[vg]/machine`, `/tutor`)에 하나만 두고,
  `/move/machine`, `/move/tutor`는 해당 게임만 고르는 입구 페이지로 더한다. 입구는 나중에 더해도 기존 URL이 바뀌지 않는다.
- 되돌리기 어려운 결정은 실제 페이지의 주인(게임 / 페이지 종류)뿐이다. 버전별 페이지를 만들 때 정한다.

- **섹션 아래에 둔다.** 도감이 `/pokedex/game/[versionGroup]`이라 규칙이 하나가 된다.
  헤더 메뉴(도감·특성·기술·성격)와 브레드크럼(`기술 > 스칼렛·바이올렛 > 기술머신`)도 URL과 맞는다.
  (2026-12-10: 브레드크럼은 고려하지 않는다. 우선순위 낮음.)
- **버전을 앞에 둔다.** 같은 버전의 목록·머신·NPC가 형제가 되어 탭으로 오간다.
  게임마다 없는 페이지(레전즈 아르세우스·챔피언스의 머신, NPC 없는 버전)는 탭을 숨기고 404로 처리한다.
- `[versionGroup]`은 도감과 같은 `version_group.identifier`를 쓴다.

## 버린 안

| 안 | 버린 이유 |
|---|---|
| 별도 게임 경로 `/game/[versionGroup]/move…` | 도감도 옮겨야 일관된다. 메뉴·브레드크럼과 URL이 어긋난다. 게임 페이지를 채울 장소·출현 데이터가 아직 0건이다 |
| ~~페이지 종류를 앞에 (`/move/machine/[versionGroup]`)~~ | ~~같은 버전의 목록·머신·NPC가 흩어져 버전 안에서 오가기 어렵다~~ (2026-12-10 채택: 같은 게임 안 전환은 표 위 링크로 감수. 기술 목록과 기술머신은 검색 주제가 다르고, 헤더 "게임"이 생기면 종류별로 연결하기 쉽다) |
| 기술머신·비전머신을 따로 | 같은 버전의 같은 표다. 한 페이지에서 구역만 나눈다 (소드·실드 기술레코드 포함) |

나중에 `/game/[versionGroup]`을 만들면 `/pokedex/game/…`·`/move/game/…`로 **연결만 하는 허브**로 둔다.
같은 내용을 두 URL로 내보내지 않는다.

## 페이지끼리 나누는 역할

- **비전머신 ↔ 배틀 밖 기술**: 풀베기·파도타기가 양쪽에 나온다. 머신은 번호·기술, 배틀 밖 기술은 필드에서 하는 일(필요 배지 포함)을 맡는다.
- **버전별 목록 ↔ 머신·NPC**: 목록에는 머신 번호만 열로 보이고, 자세한 것은 머신·NPC 페이지로 연결한다.
- **언어별 ↔ 모든 기술**: 모든 기술은 성능 비교, 언어별은 이름 비교·검색. 모든 기술 목록에 언어별 이름 열을 넣지 않는다.
- **Z기술·다이맥스기술 ↔ 모든 기술**: 이 기술들은 원래 기술에서 바뀌는 것이라, 원래 기술·필요 조건과 함께 따로 보여 준다.

## 데이터 현황과 필요한 것 (2026-12-03 Supabase 조회)

### 버전별 기술 목록
- `version_move`: 적·녹 ~ 스칼렛·바이올렛 21개 버전의 이름·설명·타입·위력 등.
- 레전즈 Z-A·챔피언스는 `version_move`에 0건이다. `version_move_legends_za`(784건), `champions_move`(515건)를 쓴다.
  (2026-12-10: 챔피언스는 `version_move`(23) 525건으로 합치고 `champions_move`를 지웠다. 패치는 `version_patch`, 쓸 수 있던 기간은 `version_move_availability`. [챔피언스 기술 저장과 패치 적용](2026-12-09-champions-move-patch.md))
  레전즈 아르세우스는 `version_move_legends_arceus`에 전용 능력치(기본·속공·강공)가 있다. 세 게임은 열 구성이 다른 표가 필요하다.
- `is_usable`만으로는 부족하다. 사용 가능인데 배우는 포켓몬이 없는 기술이 썬·문 36, 울트라썬·울트라문 42, 소드·실드 28, 스칼렛·바이올렛 18개 등이다. 표시 기준을 정한다.
- 1~5세대 설명은 모두 오메가루비·알파사파이어 문구와 같다. "당시 설명"으로 보여 주지 않는다.
- 버전별 한국어 이름은 있다(현재 이름과 다른 기술 50개).

### 기술머신·비전머신·기술레코드
- `version_move.machine_type`(TM/HM/TR)·`machine_number`: 번호 중복·빈 번호 없음. Z-A는 `version_move_legends_za`에 160개.
- 없음: 입수 장소·가격·일회용 여부 (`location`, `poke_acquisition` 0건).
- 확인 필요: 브릴리언트 다이아몬드·샤이닝 펄 TM48 스킬스웹을 머신으로 배우는 포켓몬이 0마리.

### 기술 NPC
- `poke_move`(learn_method = tutor)에서 기술 목록을 뽑는다. 크리스탈 3, 에메랄드 30, 블랙2·화이트2 69, 울트라썬·울트라문 78, 소드·실드 26개 등.
- **레츠고 누락**: 파트너 기술 11개를 배우는 포켓몬이 0건이다.
- 없음: 장소·비용(조각·BP)·조건. 0건인 버전은 NPC가 원래 없는지 확인한다.

### 언어별 기술 이름
- `move` 902개 모두 한·영·일 이름이 있다.
- 없음: 프랑스어·독일어·스페인어·이탈리아어·중국어(간체·번체).
- 필요: `move_name(move_id, language, name)`. 영·일 예전 이름까지 보이려면 버전 범위도 둔다.

### 배틀 밖에서 쓰는 기술
- 없음. `move_effect`에는 배틀 효과만 있다.
- 대상(PokémonDB 기준 18개): 비전 계열 + 구멍파기·순간이동·달콤한향기·알낳기·우유마시기·박치기·비밀의힘.
- 필요: `move_field_effect(move_id, from_version_group_id, to_version_group_id, effect_ko, condition_ko)`.
  예: 달콤한향기는 2~6세대와 브릴리언트 다이아몬드·샤이닝 펄에서 사용, 6세대는 무리배틀, 4~5세대·X·Y는 날씨 없을 때만.

### 성질별
- `move_property` 9종, `move_property_map` 132건 (챔피언스는 `champions_move_property_map`).
  (2026-12-10: 두 표를 버전별 `version_move_property`로 합쳤다. SV 163건·챔피언스 121건.)
- 확인 필요: 성질이 세대마다 생긴 시점(베기·바람은 9세대 등). 지금은 버전 범위가 없다.

### 버전별 변경점
- `move_change_log` 639건. 필드: 위력·명중·PP·분류·타입·우선도·효과·성질 등.
- 변경이 기록된 버전: 3·5·8·9·11·13·15·17·18·21·23(챔피언스).

### Z기술
- `move_variant = z-move`는 공통 Z기술 18개뿐이다.
- 전용 Z기술(필살 피카슛 등)은 `move`에 있지만 `variant_id`가 비어 있다.
- 없음: Z크리스탈, 원래 기술, 전용 Z기술의 포켓몬 연결.

### 다이맥스기술
- `move_variant = max-move`는 19개(다이월 포함).
- 거다이맥스 기술은 `g-max-wildfire`가 `move`에 없다. 전체 수록 여부를 확인한다.
- 없음: 타입 → 다이맥스기술 대응, 거다이맥스 포켓몬 연결, 위력 변환표.

## 구현 순서

1. ~~`/move` 허브 + `/move/all` 이동~~ (완료)
   - 검색창 `action`, metadata canonical, 브레드크럼을 함께 바꿨다.
   - 기존 `/move?쿼리` 링크는 `/move/all`로 리다이렉트한다 (`next.config.ts`).
2. `/move/game/[versionGroup]` + `/machine`
3. `/move/language`(한·영·일), `/move/property/[property]`, `/move/change`
4. `/move/game/[versionGroup]/tutor`: 레츠고 데이터 보완 후
5. `/move/z-move`, `/move/max-move`: 분류·연결 데이터 보완 후
6. `/move/field`: 새 테이블 입력 후

## 근거
- 조사 사이트: [PokémonDB 기술](https://pokemondb.net/move)(Z기술·배틀 밖 기술·필중·일격필살 묶음, HM 표),
  [PokémonDB 기술 NPC](https://pokemondb.net/mechanics/move-tutors),
  [Serebii 언어별 이름](https://www.serebii.net/attackdex-sv/languages.shtml),
  [Bulbapedia 기술 목록 분류](https://bulbapedia.bulbagarden.net/wiki/Category:Lists_of_moves)(검색 결과만, 본문 접속 차단).
- 달콤한향기: [PokeDB](https://pokedb.org/moves/sweet-scent/), [PokémonDB 배틀 밖 기술](https://pokemondb.net/move/group/field).
- 레츠고 NPC: [Serebii](https://serebii.net/letsgopikachueevee/movetutors.shtml).
