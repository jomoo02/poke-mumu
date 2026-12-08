# 기술의 "현재 값" 기준과 move 성능 열 이관 (2026-12-08)

`move`의 성능 열(위력·PP·명중·타입·분류·우선도·대상·추가효과 확률·설명)과 `version_move`가 같은 값을 두 번 들고 있다.
`move_current` 뷰는 `COALESCE(vm, m)`로 둘을 섞는다. 성능 값은 버전별 테이블에만 두고, `move`에는 정체성만 남긴다.

## 선택: 현재 값 = 최신 데이터 (쓸 수 있는지와 상관없이)

"현재 값"은 모든 기술 목록·기술 상세의 기본값이다. 버전별 페이지는 그 버전의 행을 그대로 보여 준다.

| 항목 | 현재 값 | 예 |
|---|---|---|
| 이름·위력·명중·우선도·대상·확률·설명·타입·분류 | **최신 데이터** (챔피언스 포함) | 생생버블: 모든 기술 60 (SV), 레츠고 페이지 90 / 미러샷: 모든 기술 "미러샷", USUM 페이지 "미러숏" |
| PP | **챔피언스를 뺀** 최신 데이터 | 메테오어썰트: 위력 170 (챔피언스), PP 5 (SV) |
| 본편·챔피언스에 없는 기술 | **관리자가 직접 입력** | 니힐레이저 |

- **레전즈 아르세우스·Z-A는 최신 데이터에 넣지 않는다.** 두 게임의 값은 그 버전의 데이터로만 다룬다.
  기술 상세·버전별 페이지에서 따로 보여 주고 바뀐 값도 기록하지만, 모든 기술(`/move/all`)에는 반영하지 않는다.
  - 이유: 아르세우스(강공·속공)·Z-A(실시간 전투)는 본편 턴제와 값의 의미가 다르다. Bulbapedia(`LegendsMove`·`LegendsZAMove` 틀)·Showdown(`gen8legends`·`gen9legends` mod)·세레비넷도 따로 보여 준다.
  - 예: 다크홀은 Z-A에서 특수(위력 60)지만 모든 기술에서는 SV 값인 변화.
  - 예: 성장은 Z-A에서 풀로 바뀌었지만, 모든 기술에서 풀인 이유는 **챔피언스**에서도 풀로 바뀌었기 때문이다.
- "쓸 수 있는지"는 따지지 않는다. SV는 쓸 수 없는 기술도 데이터에 있다(901개 중 204개). SV에서 쓸 수 없는 기술의 SV 설명도 일반 설명이다(2026-12-08 확인).
- 결과적으로 현재 값은 **챔피언스 행(PP 제외) → 없으면 SV 행 → 없으면 관리자 입력 값**이다. SV에는 니힐레이저 말고 모든 기술(901개)이 있다.
- **PP를 빼는 이유**: 챔피언스 PP는 기존 게임에서 PP를 올린 값을 기준으로 하고 밸런스 패치까지 더해져, 다른 게임과 비교할 수 없는 독자적인 값이 너무 많다(SV와 다른 기술 515개 중 417개). 챔피언스 PP는 챔피언스 버전에서만 보여 준다.

### 아르세우스·Z-A에서 타입·분류가 바뀐 기술 (최신 데이터에는 반영하지 않음)
2026-12-08 조회:

| 게임 | 기술 | 직전 본편 → 이 게임 | 비고 |
|---|---|---|---|
| 아르세우스 | 압정뿌리기 | 땅/변화 → 땅/물리 (위력 40) | 가시가 박히는 공격기 |
| 아르세우스 | 스텔스록 | 바위/변화 → 바위/물리 (위력 40) | 〃 |
| 아르세우스 | 더블어택 | 노말/물리 → 노말/변화 | 아르세우스에서 변화 기술이 맞음(2026-12-08 확인). 설명은 비어 있음 |
| Z-A | 다크홀 | 악/변화 → 악/특수 (위력 60, plus 72) | base·plus·rogue 모두 |
| Z-A | 성장 | 노말/변화 → 풀/변화 | 챔피언스도 풀 |
| Z-A | 물기 | 악/물리 → 악/특수 | rogue 변형만 |
| Z-A | 매지컬샤인 | 페어리/특수 → 페어리/물리 | rogue 변형만 |

- 아르세우스에서 처음 나온 기술 21개(독침천발 등)는 SV에 같은 타입·분류로 있어 변경이 아니다.

### 버린 안
| 안 | 버린 이유 |
|---|---|
| 쓸 수 있는 최신 버전 기준 | 기술마다 기준 버전이 달라진다(생생버블은 레츠고, 미러샷은 USUM). 최신 데이터 하나로 통일한다 |
| 외전 모두 제외 (본편만) | 성장 풀 타입, 챔피언스 밸런스 변경이 현재 값에 안 보인다. 챔피언스는 본편과 같은 턴제 배틀이다 |
| 아르세우스·Z-A도 최신 데이터에 포함 | 다크홀이 위력 없는 특수기가 되고, 실시간 전투·스타일 수치가 턴제 값과 섞인다 |
| 외전 전용 기술은 그 외전 값으로 자동 대체 | 아르세우스·Z-A를 최신 데이터에서 뺀 규칙과 어긋난다. 관리자가 직접 입력한다 |
| 챔피언스 PP까지 반영 | PP 업그레이드 기준 + 독자 패치라 다른 게임과 비교할 수 없다 |
| 외전 전용 기술은 모든 기술 목록에서 제외 | 니힐레이저를 기술 목록에서 찾을 수 없게 된다 |

### `move_current`와 달라지는 점
- SV에서 쓸 수 없어 예전 게임 값을 보이던 기술 → SV 값 (이름 7개, 레츠고 파트너 기술 11개 등).
- 챔피언스에 있는 기술 515개 중 PP를 뺀 값이 다른 기술 → 챔피언스 값 (위력 23·명중 4·타입 2·대상 1·확률 3).
- 니힐레이저 → 관리자 입력 값.

## 선택: 변경 이력은 처음 생긴 버전에 한 번만 기록한다

뒤 버전이 앞 버전의 변경을 이어받으면 다시 기록하지 않는다.

| 열 | 뜻 | 성장 예 |
|---|---|---|
| `version_group_id` | 변경이 **처음 생긴** 버전 | 22 (Z-A) |
| `compared_version_group_id` (새 열) | 비교 기준 버전 | 21 (SV) |
| `field` | 항목 코드 (`type`, `power` …). 지금의 한국어 자유 문자열을 바꾼다 | `type` |
| `old_value` → `new_value` | | 노말 → 풀 |

- **비교 기준**: 본편은 직전 본편 버전, 외전(아르세우스·Z-A·챔피언스)은 출시 당시 본편(SV)과 비교한다.
  챔피언스를 직전 버전인 Z-A와 비교하면 꽃잎댄스(Z-A 40, 챔피언스 120)가 "40→120"으로 잘못 기록된다.
- **이어받음**: SV와 비교해 나온 변경 중 같은 변경(같은 항목, 같은 이전 값→새 값)이 앞 버전에 이미 있으면 기록하지 않는다.
  성장은 챔피언스에서도 풀이지만 Z-A에서 먼저 바뀌었으므로 **Z-A 행 하나만** 둔다. 지금 있는 챔피언스(23) 행은 지운다.
  - 우연히 같은 변경을 두 게임이 각각 했어도 한 번만 기록된다. 같은 변경이라 문제로 보지 않는다.
- 화면: 기술 상세 이력에는 "Z-A (SV 대비) 타입 노말→풀"만 보인다. 챔피언스 버전 페이지에는 풀로만 보이고 변경 표시가 없다.
  모든 기술에서는 풀(챔피언스 값)이다. 최신 데이터의 출처와 변경 이력은 따로 정해진다.
- 지금 상태(2026-12-08): 아르세우스·Z-A 이력 0건, 성장 변경은 챔피언스 행으로만 있다.

### 버린 안
| 안 | 버린 이유 |
|---|---|
| 모든 버전을 한 줄 시간순으로 기록 | 성장이 Z-A·챔피언스에 두 번 "노말→풀"로 나와 이미 풀인 값이 또 바뀐 것처럼 읽힌다 |
| 버전마다 직전 버전과 비교 | 외전 수치(Z-A 실시간 전투 위력)가 끼면 다음 버전에 가짜 변경이 생긴다 |
| 계열별(본편·아르세우스·Z-A·챔피언스)로 각각 기록 | 성장처럼 Z-A에서 생긴 변경을 챔피언스가 이어받은 관계가 두 번 기록된다 |

## 선택: 챔피언스는 패치마다 변경을 저장하고, 최신은 날짜로 정한다

`version_group.sort_order`는 게임 나열 순서(1~23, id와 다름)라 패치를 표현할 수 없다.
10세대 본편이 나온 뒤 챔피언스 패치가 오면 순서 값으로는 어느 쪽이 최신인지 알 수 없다. `sort_order`는 화면 정렬에만 쓴다.

1. **패치 테이블** `champions_patch(id, version, released_at)`. 출시 버전도 첫 패치로 넣는다.
2. **패치별 변경**: `move_change_log`에 `champions_patch_id`를 둔다. 지금의 `champions_version` 텍스트 열(30건 모두 비어 있음)을 바꾼다.
3. **`champions_move`는 최신 패치 값**을 유지한다. 패치가 오면 갱신하고 바뀐 것을 2번에 기록한다.
4. **`version_group.released_at`**(출시일)을 더한다.

**최신 값 계산**: 기술마다 아래 둘 중 날짜가 늦은 쪽의 값을 쓴다(PP는 챔피언스 제외 규칙 그대로).
- 그 기술이 있는 가장 최신 본편 버전의 출시일
- 챔피언스에서 그 기술이 마지막으로 바뀐 패치일 (한 번도 안 바뀌었으면 챔피언스 출시일)

예: 10세대 출시 뒤 1.3 패치에서 X만 바뀌면 X는 챔피언스 1.3 값, 나머지는 10세대 값.
지금은 챔피언스가 가장 최신이라 결과가 "챔피언스(PP 제외) → SV"와 같다. 날짜 계산은 10세대가 나올 때 의미가 생긴다.

- 패치 시점별 전체 값("1.1 패치 때 값")을 보여 줄 페이지가 필요해지면 패치별 스냅샷 테이블을 더한다. 지금은 변경 기록만 둔다.

## 선택: 게임 계열은 `version_group.series`에 둔다

규칙("최신 후보인가")이 아니라 사실("어느 계열인가")을 저장하고, 규칙은 뷰에서 정한다.

| 값 | 버전 그룹 |
|---|---|
| `mainline` | 1~19, 21 (레츠고·BDSP 포함) |
| `legends-arceus` | 20 |
| `legends-za` | 22 |
| `champions` | 23 |

- text + CHECK 제약, 값은 kebab-case (`machine_type`·`za_variant`와 같은 방식).
- 쓰는 곳: 최신 데이터 `series in ('mainline', 'champions')`, 변경 이력 비교 기준(외전은 출시 당시 본편과 비교), 효과 문장.
- `move_effect.scope`도 `series`로 이름을 바꿔 맞춘다. 값이 같고, 코드에서 쓰는 곳이 없다(2026-12-08 확인).
- 챔피언스 PP 예외는 계열로 설명되지 않는 열 단위 예외라 열로 만들지 않고 뷰와 이 문서에 둔다.
- 아르세우스·Z-A를 `legends` 하나로 묶지 않는다. 전용 테이블의 열 구성이 서로 다르다.

### 버린 안
| 안 | 버린 이유 |
|---|---|
| `scope` | `move_effect.scope`와 바로 맞지만 `version_group`에서는 "범위"라는 뜻이 모호하다 |
| `is_latest_source` (boolean) | 사이트 규칙을 데이터에 박는다. 변경 이력 비교 기준·효과 문장에는 못 쓴다 |
| `battle_system` | 아르세우스도 턴제라 "턴제만 최신 후보"로 걸러지지 않는다 |

## 선택: 관리자 입력 값은 `move_latest_fallback`에 둔다

본편·챔피언스에 없는 기술(지금은 니힐레이저 1개)만 행을 갖는 1:1 테이블이다.

```
move_latest_fallback
  move_id          PK, FK → move.id
  type_id, damage_class_id, power, pp, accuracy,
  priority, target_id, effect_chance, description   ← version_move 성능 열과 같은 구성
  note             값의 출처 (예: Bulbapedia 정보 상자)
  updated_at       timestamptz
```

- **대체값으로만 쓴다.** `move_latest`는 챔피언스(PP 제외) → 본편 최신 → `move_latest_fallback` 순으로 찾는다. 다른 데이터를 고치는 용도로 쓰지 않는다.
- 이름(`name_ko/en/ja`)은 `move`의 정체성 열이라 두지 않는다.
- **밀려난 행 확인**: 본편·챔피언스 행이 생겼는데 대체값이 남은 기술을 찾는 쿼리로 확인하고, 관리자가 지운다.
- **빠진 값 확인**: 어디에도 값이 없는 기술이 0건인지 1단계 검증에 넣는다.
- **초기 데이터**: 니힐레이저는 지금 `move` 행 값(드래곤/특수, 위력 200, PP 10, 명중 100)을 그대로 넣는다. Z-A `base` 행의 위력·PP와 같다.
- 이름은 누가 넣는지(`manual`)보다 언제 쓰이는지(`fallback`)를 드러낸다.

### 버린 안
| 안 | 버린 이유 |
|---|---|
| `move` 성능 열을 입력용으로 남김 | 902행 중 1행만 쓰는 열이 남고, 값이 두 곳이 되어 이관 목표와 어긋난다 |
| `version_move`에 가짜 버전 그룹(`manual`) | 게임 목록·허브·`/move/game/[vg]` 등 모든 곳에서 가짜 게임을 걸러야 한다 |
| `version_move`의 Z-A(22) 행에 관리자 값 | Z-A 행은 Z-A 게임 값이라는 약속이 깨지고, Z-A 공통 열을 모을 때 겹친다 |

## 이관 방법: 추가 → 옮기기 → 지우기

`move`를 새 테이블로 바꾸지 않는다. `move.id`를 FK로 가리키는 테이블이 11개(`poke_move` 67만 행 포함)이고, 바뀌는 것은 성능 열의 위치뿐이다.

1. **추가**: `version_group.series` 열, `move_effect.scope` → `series` 이름 변경, `move_latest_fallback` 테이블, 새 뷰 `move_latest`.
   - 출처: `champions_move`(PP 제외) → `version_move` SV 행 → `move_latest_fallback`.
   - 외전을 `version_move`로 모으는 작업(공통 열 + 확장 테이블)을 하면 뷰의 출처만 바꾼다.
   - `move_current`와 비교해 차이가 위 "달라지는 점" 목록과 같은지 확인한다.
2. **쓰기 막기 → 건너뜀**: admin(`app/(admin)`)은 쓰지 않는 예전 코드라 2026-12-08에 지웠다. 이제 `move` 성능 열에 쓰는 코드가 없다.
   값은 SQL로 `version_move`·`move_latest_fallback`에 직접 넣는다. `move_latest`는 `move` 성능 열을 읽지 않으므로,
   임시 트리거(성능 열 수정 차단)는 두지 않는다. 4단계에서 열을 지우면 잘못 고칠 일 자체가 없어진다.
3. **읽기 옮기기**: 한 곳씩 `move_latest`로 바꾼다. `entities/`·`app/pages/`는 `_pages`로 옮기면서 바꾼다.
   - 뷰 이름은 `move_latest`로 유지한다. `move_current`를 지운 뒤 이름을 되돌리지 않는다(이름이 "최신 데이터" 규칙을 드러내고, 이름 변경 단계가 하나 줄어든다).
   - 2026-12-08 완료: `_pages/move/all/api/move.ts`(`/move/all`), `entities/move/api/index.ts` `getRecentMoveByIdentifier`(`/move/[identifier]`).
     위력 0 → null 변환은 데이터를 고쳐서 지웠다.
   - 쓰지 않던 `getAllRecentMoves`와 `app/pages/move-identifier/`는 지웠다. 이제 코드에서 `move_current`를 읽는 곳이 없다(`types_db.ts` 제외).
   - 주의: `move_latest.version_group_id`는 값을 가져온 버전이라 챔피언스 기술이면 23이다. 배우는 포켓몬 조회 같은 본편 버전 기준에 쓰지 않는다.
4. **지우기**: 사용처 0건 확인 → 성능 열 백업 테이블 → `move_current` 삭제 → 성능 열 DROP → `types_db.ts` 다시 생성 후 `tsc`.
   - 2026-12-08 완료 (마이그레이션 `drop_move_current_and_move_stat_columns`). 3단계 코드 배포 뒤 API 로그에서 `move_current` 요청이 끊긴 것을 확인하고 적용했다.
   - 지운 열: `type_id`, `damage_class_id`, `target_id`, `power`, `pp`, `accuracy`, `priority`, `effect_chance`, `description` (FK 3개·인덱스 2개 함께 삭제).
     `move`에 남은 열: `id`, `created_at`, `identifier`, `name_ko/en/ja`, `generation`, `variant_id`, `move_number`, `contest_*`, `is_contact`.
   - 백업: `move_stat_backup_20261208` (902행, RLS 켜고 정책 없음 = service role만). 기술 상세 페이지 작업이 끝나면 지운다.
   - 검증: `move_latest` 902행 전체 해시가 적용 전후 같음, 출처 분포 515/386/1 그대로, `tsc` 통과, 운영·로컬 `/move/all`·상세 정상.
   - 이관 완료. 기술의 현재 값은 `move_latest` 하나만 본다. 외부 수집 파이프라인이 `move` 성능 열에 쓰고 있었다면 `version_move`로 바꿔야 한다.


## 1단계 결과 (2026-12-08 적용)

마이그레이션 4개: `version_group_add_series`, `create_move_latest_fallback`, `create_move_latest_view`, `move_effect_rename_scope_to_series`.

- `move_latest` 열은 `move_current`와 같은 이름에 `source`(`champions`/`mainline`/`fallback`)를 더했다.
  `version_group_id`는 값을 가져온 버전이다(챔피언스는 `series = 'champions'`인 버전, 대체값이면 null). 3단계 코드(`versionGroupId:version_group_id`)가 이름을 그대로 쓴다.
- 검증: 902행(champions 515 / mainline 386 / fallback 1), 출처 없음 0건, `move_current`와 차이는 위 "달라지는 점"과 같다.
  성능: 목록 23ms, 상세 1.5ms. 새 열 `series`에 통계가 없을 때는 62ms였고 `analyze version_group` 뒤 23ms가 됐다.
  anon은 902행을 읽고 쓰기 권한은 없다. advisor 새 경고 없음(대체값 FK 인덱스 3개는 "사용 안 함" INFO, 1행 테이블이라 정상).
- 확인된 데이터 문제 (뷰가 아니라 원본 데이터):
  - SV `version_move`의 변화 기술 14개가 위력 `0`이다(`chilly-reception`, `shed-tail`, `tidy-up` 등 9세대 변화 기술). → 2026-12-08 SV 행 14개를 null로 고쳤다. `move` 행은 아직 0이라 `move_current`(현재 `/move/all`)에는 0으로 보인다. `move` 성능 열은 4단계에서 지운다.
  - SV `clangorous-soul` 명중 100 → 챔피언스 null.
  - 다이월(max-guard) SV 행 PP가 null이다(`move`에는 10). 다른 다이맥스 기술 18개는 `move`·SV 모두 null이다.

## DB 작업 규칙 (supabase-postgres-best-practices 점검, 2026-12-08)

새로 만드는 것:
- **`move_latest` 뷰는 `security_invoker = on`**. 기존 뷰 7개가 모두 이 설정이다. 없으면 뷰가 RLS를 건너뛴다.
- **뷰 모양은 LATERAL**(기술마다 최신 행 1개를 인덱스로 찾기). 값은 `COALESCE`가 아니라 출처 행을 먼저 정한 `CASE`로 고른다.
  측정(같은 모양 SELECT): 목록 19ms·상세 2ms, 지금 `move_current`는 41ms·44ms(디스크 정렬, 상세에서도 전체 계산).
  `work_mem`을 올리지 않고 쿼리 모양으로 해결한다.
- **열 타입**: `series`·`field`는 text + CHECK, `released_at`은 `date`, `champions_patch.id`는 `bigint generated always as identity`.
- **FK 열에는 인덱스**: `move_change_log`의 `compared_version_group_id`·`champions_patch_id`, `move_latest_fallback`의 `type_id`·`damage_class_id`·`target_id`.
  (`move_latest_fallback.move_id`는 PK라 따로 필요 없다.)
- **새 테이블은 RLS를 켜고** 다른 테이블과 같은 읽기 정책(`SELECT … using (true)`)만 둔다. 쓰기는 service role·SQL로만 한다.
- **새 함수를 만들면 `set search_path = ''`**. 지금 `sync_*_sequence` 등 22개 함수가 이 경고를 받고 있다.
- **마이그레이션**: 단계마다 `apply_migration`으로 나눠 기록한다. 제약은 `DO` 블록으로 있는지 확인한 뒤 추가한다(`ADD CONSTRAINT IF NOT EXISTS`는 없다).

이미 있는 것 중 기술 페이지와 관련된 것 (advisor `unindexed_foreign_keys`):
- `move_property_map.property_id` → `/move/property/[property]`가 이 열로 찾는다.
- `poke_move(version_group_id, learn_method_id)` → `/move/game/[vg]/tutor`·`machine`이 67만 행에서 이 조건으로 찾는다. 복합 인덱스로 둔다.
- `move_change_log.version_group_id` → `/move/change`의 버전 필터.
- `version_move`·`champions_move`·외전 테이블의 `type_id`·`damage_class_id`·`target_id`는 참조 테이블이 작고 지우지 않아 효과가 적다. advisor 정리 때 함께 본다.
- `anon`·`authenticated`에 move 테이블 INSERT/UPDATE/DELETE 권한이 남아 있다. 지금은 RLS에 SELECT 정책만 있어 쓰기가 막힌다. 최소 권한 원칙으로 회수를 검토한다.

## 근거
- 2026-12-08 Supabase 조회: `move_current`와 `move` 차이 19건, SV 쓸 수 없는 기술 204개,
  SV 대비 Z-A(339개) 타입 1·분류 1·위력 35, 챔피언스(515개) PP 417·위력 23·명중 4·타입 2.
- 참조 구조: Showdown(최신 데이터 + 세대별 덮어쓰기, 쓸 수 없는 기술은 `isNonstandard`), PokeAPI(`MoveChange`에 이전 값),
  세레비넷(세대별 전체 복사), Bulbapedia(외전 전용 틀 `LegendsMove`·`LegendsZAMove`).
