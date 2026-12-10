# 챔피언스 기술 저장과 패치 적용 (2026-12-09)

챔피언스는 패치로 기술 값과 쓸 수 있는 기술이 바뀐다. 지금 DB는 이를 표현하지 못한다.
- `champions_move` 515행은 1.2.0 값이다(이 문서에서 `version_move`로 합치기로 했다). 1.3.0이 빠져 있고, 1.1.0부터 쓸 수 없는 3개(알낳기·버섯포자·파워시프트)도 구분 없이 들어 있다.
- `move_change_log`의 챔피언스 행 30개는 `champions_version`(텍스트)이 모두 비어 있다. 베어가르기·스타어설트처럼 1.2.0에 생긴 값도 출시 때 값처럼 보인다.

패치 내역 자체는 [챔피언스 패치 내역](../research/champions-patch-history.md)에 정리했다.
[기술의 "현재 값" 기준](2026-12-08-move-current-value.md)의 "챔피언스는 패치마다 변경을 저장" 절을 이 문서가 구체화한다.

## 선택 1: 패치는 `version_patch` 테이블에 둔다

```
version_patch
  id                bigint generated always as identity  PK
  version_group_id  FK → version_group.id
  version           text   '1.3.0'   CHECK (version ~ '^[0-9]+\.[0-9]+\.[0-9]+$')
  released_at       date   한국 날짜
  UNIQUE (version_group_id, version)
  UNIQUE (version_group_id, id)       ← 이력의 복합 FK가 가리킨다
```

- **Switch 버전 번호**를 쓴다. 모바일은 번호가 따로 매겨진다(모바일 1.1.0 = 06-03).
- **버그 수정만 있는 버전도 넣는다** (1.0.3·1.1.4·1.1.5·1.2.2). 패치 내역을 빠짐없이 보여 줄 수 있고 비용이 없다. 초기 데이터 8행.
- **날짜는 한국 날짜**(`date`). 시각은 두지 않는다. 1.0.3처럼 출처마다 하루 다르면 한국 날짜로 맞추고 패치 내역 문서에 근거를 남긴다.
- **순서는 `released_at`**으로 정한다. 같은 게임에 같은 날 두 버전은 없다.
- `version`에 "Ver."를 붙이지 않는다. 표시 문자열은 화면에서 만든다.
- 출시 버전도 행으로 넣는다(1.0.2). "출시"는 그 게임의 가장 이른 패치라 따로 표시하지 않는다.

### 버린 안
| 안 | 버린 이유 |
|---|---|
| `champions_patch` (앞 결정 문서의 이름) | 열에 챔피언스만의 것이 없다. `version_group_id`가 있어야 이력 행의 패치가 같은 게임 것인지 복합 FK로 막을 수 있다 |
| 이력 행마다 버전·날짜 텍스트 | 같은 사실이 행마다 복사되고, 날짜 수정 시 여러 행을 고쳐야 한다 |
| 레귤레이션(M-A…)을 패치에 넣기 | 배틀 규칙·기간이라 패치와 다른 개념이다. 지금은 시작일이 같을 뿐이다. 필요해지면 따로 둔다 |
| `timestamptz`로 시각까지 | 출처가 날짜만 준다. 1.3.0처럼 점검 연장으로 시각이 바뀌기도 한다 |

## 선택 2: 챔피언스 값은 `version_move`의 챔피언스(23) 행에 둔다

`champions_move`는 따로 두지 않는다. **열 구성이 같으면 한 테이블, 다를 때만 나눈다**(게임별로 나누지 않는다).

| 확인한 것 (2026-12-09) | 결과 |
|---|---|
| 열 | `champions_move`의 성능 열(이름·설명·타입·분류·위력·PP·명중·우선도·대상·추가효과 확률)은 모두 `version_move`에 있다 |
| 키 | 같은 기술에 키가 둘(`id` 1~515, `base_move_id`). 다른 테이블은 `base_move_id`만 가리킨다 |
| 제약 | `version_move`의 `UNIQUE (move_id, version_group_id)` 밖에 있어 "기술·버전마다 1행"이 챔피언스에는 걸리지 않는다 |
| 중복 | identifier·영어·일본어 이름 515행이 모두 `move`와 같다 |
| 쓰는 곳 | `move_latest` 뷰와 `champions_move_property_map` FK뿐. 코드가 직접 읽지 않는다 |

| 무엇 | 어디 | 내용 |
|---|---|---|
| 지금 값 | `version_move` (`version_group_id = 23`) | **한 번이라도 쓸 수 있었던** 기술만, **최신 패치의 게임 데이터** 값. `move_latest`가 ①로 읽는다 |
| 지금 쓸 수 있는가 | `version_move.is_usable` | 다른 버전과 같은 뜻. 사용 가능 기간의 `until_patch_id is null`과 같아야 한다 (적용 절차 7에서 확인) |
| 바뀐 값 | `move_change_log` + `patch_id` | 선택 3 규칙 |
| 쓸 수 있던 기간 | `version_move_availability` (새 테이블) | 기술마다 기간 여러 개 |
| 성질 | `version_move_property` (새 테이블) | 선택 5 |
| 배우는 포켓몬 | `champions_poke_move` (그대로) | `poke_move`는 배우는 방법·레벨이 필수인데 챔피언스는 "배울 수 있음"뿐이라 모양이 다르다 |

```
version_move_availability
  move_id, version_group_id   FK → version_move (move_id, version_group_id)
  from_patch_id               FK (version_group_id, from_patch_id)  → version_patch (version_group_id, id)
  until_patch_id  null        FK (version_group_id, until_patch_id) → version_patch (version_group_id, id)
  PK (move_id, version_group_id, from_patch_id)
```

- 예: 우유마시기 (1.0.2, 1.1.0), (1.2.0, null). 알낳기 (1.0.2, 1.1.0). 묵사발 (1.3.0, null).
- 복합 FK라 다른 게임의 패치나 `version_move` 행이 없는 기술을 가리킬 수 없다. 테이블 이름에 챔피언스를 넣지 않는다(패치가 있는 게임이면 같은 구조).
- **사용 가능은 champout `available` 값**이다. 배우는 포켓몬이 있는지와 다르다(막치기는 사용 가능이지만 1.2.0부터 배우는 포켓몬이 없다). 화면에서 무엇을 보여 줄지는 페이지를 만들 때 정한다.
- 쓸 수 없게 된 기술도 행을 남긴다(`is_usable = false`). 값은 최신 데이터 그대로다. 현재 값 규칙("쓸 수 있는지 따지지 않는다")과 같다.
- 한 번도 쓸 수 없었던 기술은 넣지 않는다. 넣으면 `move_latest`가 그 기술을 챔피언스 값으로 바꾼다. 그래서 SV(901행, 게임 데이터 전체)와 달리 525행이다.
- 패치 시점의 전체 값("1.1.0 때 값")은 저장하지 않는다. 필요해지면 그때 스냅샷을 더한다(앞 결정과 같음).
- 아르세우스·Z-A는 열 구성이 달라 지금 테이블을 유지한다. 공통 열을 `version_move`로 모으는 작업은 따로 한다.

### 버린 안
| 안 | 버린 이유 |
|---|---|
| `champions_move` 유지 (이 문서 첫 안) | 위 표. 열이 같은데 키·제약·이름이 따로 놀고, `move_latest`가 두 테이블을 엮어야 한다 |
| 패치마다 전체 행 복사 (515 × 패치 수) | 대부분 같은 값이 반복된다. 화면은 지금 값과 바뀐 것만 보여 준다 |
| 유효 기간 행 (값 행에 from/until 패치) | 값이 바뀐 사실이 행 구조와 이력에 두 번 표현된다. `move_latest` 조인이 복잡해진다 |
| 사용 가능 여부를 이력의 한 항목으로 | 이력은 "비교 기준과 값이 다르다"는 기록인데, 쓸 수 있는지는 비교할 기준값이 없다 |
| `is_usable`만 | 우유마시기처럼 빠졌다 돌아온 기록과 "1.3.0 추가 기술" 목록을 만들 수 없다 |
| 챔피언스를 `poke_move`에 (배우는 방법 "champions") | 가짜 배우는 방법이 모든 배우는 기술 조회에 섞인다 |

## 선택 3: 변경은 "그 값이 챔피언스에 처음 적용된 패치"에 기록한다

나무위키·공식 노트도 이렇게 적는다. 1.2.0 공식 노트는 베어가르기를 "쓸 수 있게 됨"으로만 적고, 위력 80은 들어올 때의 값이다.

| 경우 | `patch_id` | 비교 기준 `compared_version_group_id` | 예 |
|---|---|---|---|
| 처음 쓸 수 있게 될 때 SV와 다름 | 처음 쓸 수 있게 된 패치 | SV (21) | 스타어설트 1.2.0 위력 150→170, 묵사발 1.3.0 위력 —→120 |
| 쓸 수 있는 동안 바뀜 | 바뀐 패치 | 챔피언스 (23) | 스톤샤워 1.3.0 명중 90→95, 하드프레스 1.3.0 위력 —→100, 희망사항 1.2.0 PP 12→8 |
| 빠졌다 돌아오면서 바뀜 | 돌아온 패치 | 챔피언스 (23), 빠지기 전 값 | 우유마시기 1.2.0 대상 자신→자신 또는 같은 편 |

- 쓸 수 없는 동안 데이터만 바뀐 것은 기록하지 않는다. 다시(또는 처음) 쓸 수 있게 될 때 비교한다.
- **PP**: SV 대비 PP는 계속 기록하지 않는다(PP 체계가 다름). **챔피언스 안에서 바뀐 PP는 기록한다**(희망사항·힘흡수). 앞 결정의 "챔피언스는 PP만 빼고 모두 기록"을 이렇게 좁힌다.
- **외전**: 아르세우스·Z-A는 이력에 넣지 않는다(2026-12-09, 앞 결정의 "범위"). 그래서 이어받음 규칙도 없다. 성장 타입은 챔피언스 1.0.2 행(SV 대비 노말→풀)으로 둔다.
- **효과 변경**(독실 2단계, 소금절이, 골드러시 특공 2단계, 분노의주먹, 회생의기도, 속이기·만나자마자)은 `field = 'effect'`로 기록한다.
  `old_value`·`new_value`는 바뀐 부분만 짧은 한국어로 적는다(예: "스피드 1단계 하락" → "스피드 2단계 하락"). 지금 효과 전체 문장은 `move_effect`(`series = 'champions'`)에 둔다.
- **설명문**: 챔피언스 게임 데이터에는 기술 설명문이 없고 효과 요약(`wazainfo_syn`)만 있다. `version_move`(23)의 `description`은 SV 설명문을 쓰고, 효과는 `move_effect`(`series = 'champions'`)에 둔다.
  SV 설명문이 챔피언스에서 사라진 효과를 말하면 그 문장만 뺀다(프리즈드라이: "얼음 상태로 만들 때가 있다" 삭제). 효과 요약 문구만 바뀌고 동작이 같으면 이력에 넣지 않는다(기선제압 1.3.0).
- `field` 코드: `type`, `damage_class`, `power`, `accuracy`, `pp`, `priority`, `target`, `effect_chance`, `property`, `effect`, `secondary_effect`, `residual_damage`, `name`. 값은 identifier, 없음은 null.

## 선택 4: 이력의 버전·날짜 표현

```
move_change_log
  + patch_id  bigint null
    FK (version_group_id, patch_id) → version_patch (version_group_id, id)
    CHECK (version_group_id <> 23 or patch_id is not null)   챔피언스 행은 패치 필수
    인덱스 (patch_id)
  - champions_version  (30행 모두 null, 삭제)
```

- 이력 행은 **패치만 가리킨다.** 버전 번호·날짜는 `version_patch`에서 읽는다.
- 복합 FK라 챔피언스 이력이 다른 게임의 패치를 가리킬 수 없다.
- 23을 CHECK에 쓰는 것은 지금 `champions_version` CHECK와 같은 방식이다. 본편 패치도 기록하게 되면 이 CHECK는 그대로 둬도 된다(본편은 패치 선택).
- **화면 표기**: 게임 이름 + `Ver.` + 번호, 날짜는 사이트 날짜 형식. 예: "챔피언스 Ver.1.3.0 (2026-12-02) — 명중 90 → 95".
  비교 기준이 SV인 행은 "SV 대비"를 붙인다. 예: "챔피언스 Ver.1.2.0 (SV 대비) — 위력 150 → 170".

## 선택 5: 성질은 버전별 맵 하나(`version_move_property`)에 둔다

성질은 버전마다 다르다. 베기·바람은 9세대부터이고, 챔피언스는 클로 기술 4개·전광쌍격·드래곤옐에 성질을 더했다.
지금은 `move_property_map`(버전 없음, SV 기준 163행)과 `champions_move_property_map`(120행)이 따로 있어, 성질 페이지가 챔피언스 변경을 놓친다.

```
version_move_property
  move_id, version_group_id   FK → version_move (move_id, version_group_id) ON DELETE CASCADE
  property_id                 FK → move_property.id
  PK (move_id, version_group_id, property_id)
  인덱스 (property_id, version_group_id)   ← 성질별 목록
```

- 초기 데이터: SV(21) 163행 + 챔피언스(23) 121행(지금 120 + 미스트볼 구슬·폭탄). 다른 버전은 데이터가 생기면 넣는다.
- 쓰는 곳(시나리오): 성질별 목록(`/move/property/[property]`), 특성 페이지의 영향받는 기술(철주먹·예리함·방탄·옹골찬턱·방음·메가런처·바람타기·무희·방진), 기술 상세 표시, 모든 기술 목록 필터, 버전별 기술 목록.
- 최신 성질은 `move_latest`와 같은 순서(챔피언스 → 본편 최신)로 고른다. 뷰가 필요하면 페이지를 만들 때 더한다.
- 배열 열(`text[]`)·성질별 boolean 열은 버린다. `move_property`(이름·정렬·경로 identifier)에 FK를 걸 수 없거나, 성질이 늘 때 열을 더해야 한다.

## 이관 순서 (추가 → 읽기 전환 → 삭제)

앞 결정(성능 열 이관)과 같은 방식이다. 코드가 `champions_move`·성질 맵을 직접 읽지 않아 코드 변경은 타입 재생성뿐이다.

1. **추가** (마이그레이션 1개)
   - `version_patch` 8행.
   - `version_move` 챔피언스(23) 525행: 지금 `champions_move` 515행 + 1.3.0 반영(패치 수정 6행·10행 추가) + `champions_move` 오류 정정 3행. `is_usable`은 522 true, 3 false.
     - 패치 수정 6: 싫은소리·강철날개·금속음·얼음숨결 명중, 스톤샤워 명중·풀죽음 확률, 하드프레스 위력.
     - 오류 정정 3(1.3.0 변경 아님, 패치 내역에 없음): 프리즈드라이 추가효과 확률 10→null(출시 때부터 얼음 효과 없음, 이력은 1.0.2), 코칭 대상 → `all-allies`, 휘적휘적포 대상 → `all-opponents`·화상 20%.
   - `version_move_property` 284행, `version_move_availability` 526행.
   - `move_change_log`: `compared_version_group_id`·`patch_id` 열, 값 정리(적용 뒤 728행: 1행 삭제·90행 추가, 그중 이름 변경 49행), `champions_version` 삭제.
   - `version_move` 20칸 수정: SV(21) 6칸(파찌파찌액셀 위력 50→80 포함) + 다른 버전 14칸. SV만 고치면 앞 버전과 사이에 가짜 변경이 생기는 칸을 같이 고친다(검증 뷰 시뮬레이션으로 찾음).
     - 분진 명중 null→100: vg 13~18 (쓸 수 없는 레츠고·소드·실드도 비교하므로 포함).
     - 1세대 추가효과 확률 0→null: 스톤샤워·잼잼펀치·트라이어택 × vg 1·2 (1세대에는 추가 효과가 없음).
     - 소드·실드 소울비트 명중 100→null, 코칭 대상 → `all-allies` (SV와 같이).
   - `move_change_log`: `UNIQUE NULLS NOT DISTINCT (move_id, version_group_id, patch_id, field)` (지금 데이터 중복 0건).
   - 본편 이력 검증 뷰 `ingest.change_log_check`(API에 나가지 않는 `ingest` 스키마)를 새 규칙으로 다시 만든다.
     지금 뷰는 항목을 한국어로 비교하고 쓸 수 없는 행을 빼서, 그대로 두면 이력 전체가 불일치로 나온다.
     새 뷰: 항목 코드, 비교 기준은 "그 앞의 쓸 수 있던 가장 최근 본편(레츠고 포함)", 비교하는 행은 쓸 수 없어도 포함, 값·비교 기준까지 대조. 숫자 7개 항목에 이름(`name`)도 대조한다.
   - 마지막에 검증 블록(`DO`): 행 수(525·284·526·728), `is_usable` ↔ 사용 가능 기간, 비교 기준 빈 칸 0, `change_log_check` 0행. 하나라도 어긋나면 예외로 전체를 되돌린다. 통과하면 `compared_version_group_id`를 `NOT NULL`로.
   - 새 테이블은 RLS를 켜고 읽기 정책만 둔다(기존 테이블과 같음). FK 열은 PK·인덱스의 앞 열로 덮는다.
   - **완료** (2026-12-10): 백업 `backup_move_change_log_20261210`(`ingest.move_change_log_backup_20261210`·`ingest.version_move_backup_20261210`) 뒤,
     크기 때문에 `champions_move_stage1a_version_move_23`(이력 앞까지)·`champions_move_stage1b_change_log`(이력·검증 뷰) 두 개로 나눠 적용했다.
     각각 행 수·고친 칸·미리보기 체크섬을 확인하고 통과했다. 타입 재생성, `tsc` 통과.
2. **읽기 전환**: `move_latest`의 ①을 `version_move`의 `series = 'champions'` 행으로 바꾼다. 바꾸기 전후 결과가 1.3.0 반영분(패치 수정 6·추가 10)과 오류 정정 3만 다른지 확인한다.
   - 항목 코드·값 identifier → 한국어 표시 매핑은 새 기술 상세 페이지(`_pages`)를 만들 때 넣는다. 사이트를 아직 운영하지 않아, 지울 예정인 `views/move-identifier`가 1단계 뒤 "power 40 → 20"처럼 보여도 괜찮다(2026-12-10 결정).
   - **완료** (2026-12-10, `champions_move_stage2_move_latest_from_version_move`): 19개 기술 23칸만 달라졌다(체크섬 확인).
     1.3.0 추가 10개는 출처가 본편 → 챔피언스, `version_group_id` 21 → 23으로 바뀐다. 출처 분포는 챔피언스 525·본편 376·대체값 1.
     열 이름·순서와 `security_invoker`는 그대로라 타입·코드 변경은 없다. 이제 `champions_move`를 참조하는 것은 `champions_move_property_map`의 FK뿐이다.
3. **삭제**: `champions_move_property_map`, `move_property_map`, `champions_move`를 지운다. 타입 재생성 후 `tsc`.
   - **완료** (2026-12-10, `champions_move_stage3_drop_old_tables`): 지우기 직전에 `version_move`·`version_move_property`에 빠진 행 0건, 읽는 뷰 0개를 다시 확인했다.
     백업 `backup_champions_move_20261210`: `ingest.champions_move_backup_20261210`(1.2.0 원본 값 515행), `ingest.champions_move_property_map_backup_20261210`(120), `ingest.move_property_map_backup_20261210`(163).
     타입 재생성(3개 테이블만 빠짐), `tsc` 통과.
   - **백업 정리** (2026-12-10, `drop_champions_move_migration_backups_20261210`): 지금 테이블에 모두 들어 있는 백업 4개를 지웠다.
     `ingest.champions_move_backup_20261210`은 1.2.0 원본 값이 여기에만 있어 남긴다.

### 먼저 적용한 것
- 2026-12-09 `fix_luster_purge_name_ko`: 러스터퍼지 한국어 이름이 SV부터 "러스트퍼지"로 잘못 들어가 있어 `move`·`version_move`(21)·`version_move_legends_za`를 "러스터퍼지"로 고쳤다. SV 이전 "라스트버지"는 그대로다.
- 2026-12-09 `fix_legends_arceus_move_name_ko`: 아르세우스(8세대) 기술 7개에 9세대 이름이 들어가 있어 BDSP 이름으로 고쳤다. `version_move_legends_arceus` 7행과 `version_move`(20) 6행이다.
  - 고친 이름: 에어컷터·드래곤크루·메지컬리프·화염자동차·얼다바람·메가폰·섀도크루.
  - 근거: Bulbapedia는 옛 이름을 8세대까지로 적고, 나무위키는 9세대에서 고쳤다고 적는다. 사용자가 게임에서 직접 확인했다.
  - 이제 아르세우스와 BDSP 이름이 다른 기술은 없다. 그래서 이름 이력 49행은 모두 본편 사이의 변경이다.

### 이번에 하지 않는 것
- **챔피언스 1.3.0 배우는 기술**: `champions_poke_move`는 1.2.0 데이터(510개 기술)다. 1.3.0에 들어온 기술 10개는 배우는 포켓몬이 0이 되고, 새 포켓몬 23종도 없다. 포켓몬 추가와 함께 따로 한다.
- `ingest.move_proposal`의 옛 제안(한국어 항목, `champions_move` 대상)은 작업 기록이라 고치지 않는다.

## 패치 적용 절차

새 패치가 나올 때마다 이 순서로 한다. DB 변경은 사용자 확인 뒤 적용한다.

1. **버전 확인**: 공식 노트·Bulbapedia Version history에서 Switch 번호와 날짜를 확인한다.
2. **데이터 받기**: champout 새 커밋에서 `masterdata/waza.json`, `masterdata/waza_learn.json`, `rom-txt/kor/wazainfo_syn.json`, `rom-txt/kor/wazaname.json`을 꺼낸다.
3. **직전 버전과 비교**: 기술 수치·`available`·분류·설명문. 한쪽 버전에만 있는 키도 빠뜨리지 않는다.
4. **변환** (아래 표).
5. **대조**: 공식 노트·나무위키 레귤레이션 문서·Bulbapedia와 비교한다. 다르면 사용자에게 확인한다.
6. **마이그레이션 1개**로 적용: `version_patch` 행 → `version_move`(23) 수정·추가 → `version_move_property` → 사용 가능 기간(`is_usable` 함께) → 이력 → 배우는 기술.
7. **검증**: `version_move`(23) 전체를 champout 새 버전과 비교해 차이 0건, `is_usable`과 기간의 `until_patch_id is null`이 일치, 이력 행 수, `move_latest` 출처 분포.
8. **문서**: 패치 내역 문서에 그 버전 절을 더한다.

### champout 값 변환

| champout | DB | 비고 |
|---|---|---|
| `power` 0 | null | 변화 기술 |
| `power` 1 | null | 가변 위력 표시값. 하드프레스·묵사발처럼 실제 숫자가 오면 그 값 |
| `accuracy` 101 | null | 반드시 맞음 |
| `category` 0·1·2 | physical·special·status | |
| `type` 0~17 | normal, fighting, flying, poison, ground, rock, bug, ghost, steel, fire, water, grass, electric, psychic, ice, dragon, dark, fairy | |
| `target` 0 / 1 / 2 / 4 / 5 / 6 / 7 / 8 / 9 / 10 / 11 / 12 / 13 / 14 | selected-pokemon / user-or-ally / ally / all-other-pokemon / all-opponents / user-and-allies / user / all-pokemon / random-opponent / entire-field / opponents-field / users-field / specific-move / all-allies | 7 중 회생의기도는 fainting-pokemon |
| `classification_a/b` 1~9 | punching, sound, dance, slicing, wind, powder, ball-bomb, pulse, biting | 10 폭발·11 정신·12 회복은 `move_property`에 없어 지금은 넣지 않는다 |
| 추가효과 확률 | 설명문 "N% 확률" | `waza.json`에 열이 없다 |
| `available` 1 | 사용 가능 기간 | |

## 근거
- 2026-12-09 champout 1.0.2·1.1.0·1.2.0·1.3.0 비교, DB `champions_move`와 대조 (1.3.0 미반영 외 수치·성질 일치).
- 2026-12-09 기술 목록 교차 검증: 지금 쓸 수 있는 522개가 champout 1.3.0·serebii "Useable Moves"와 이름까지 일치. Bulbapedia 챔피언스 배우는 기술 254쪽의 합은 520개(배우는 포켓몬 없는 막치기·발버둥 제외)로 일치. 1.1.0에 빠진 3개(알낳기·버섯포자·파워시프트)는 champout에만 근거가 있다.
- 값 대조에서 Bulbapedia만 다른 목화포자(명중·PP)·니들가드·킹실드·트랩셸(PP)은 serebii·champout이 우리 값과 같아 Bulbapedia 오류로 본다.
- 공식 노트(Bulbapedia Version history), serebii, 나무위키 M-A~M-D. 자세한 내용은 패치 내역 문서.
