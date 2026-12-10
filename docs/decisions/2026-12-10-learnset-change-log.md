# 배우는 기술의 패치·DLC 변경 저장 (2026-12-10)

**구현은 포켓몬 상세 페이지 작업 때 한다.** 이 문서는 저장 방식만 정한다.

같은 게임 안에서도 패치나 DLC로 배우는 기술이 바뀐다.
- 챔피언스 1.2.0: 브리두라스가 메탈버스트를 배울 수 없게 바뀌었다.
- SV: DLC나 패치로 특정 포켓몬이 새 기술을 배울 수 있게 되었다.

지금 DB는 이를 표현하지 못한다. 배우는 기술 표가 버전마다 **마지막 상태 하나만** 갖고 있다.
- `champions_poke_move(poke_key, move_id)` 15,715행: 1.2.0 시점 상태다. 브리두라스–메탈버스트 행이 없어서, 원래 배울 수 없었는지 1.2.0에 빠졌는지 구분할 수 없다.
- `poke_move(poke_key, move_id, version_group_id, learn_method_id, level, detail)`: SV(21) 행에 패치·DLC 정보가 없다(`detail`도 모두 비어 있다). DLC로 추가된 기술이 처음부터 있던 기술과 섞여 있다.

보여 주려는 화면은 **"그 버전에서 지금 배우는 목록 + 바뀐 행 표시"**다(예: "2.0.1에서 추가", "1.2.0부터 배울 수 없음").

## 선택: 현재 상태는 그대로 두고, 바뀐 것만 변경 이력에 적는다

`poke_move`(그 버전에서 지금 배우는 기술)는 지금처럼 두고, 패치·DLC로 바뀐 것만 별도 표에 적는다. [기술의 변경 이력](2026-12-08-move-current-value.md)(`move_change_log`)과 같은 방식이다.

```
poke_move_change_log   (초안, 이름·열은 구현 때 확정)
  poke_key          text
  move_id           FK → move.id
  version_group_id  FK → version_group.id
  learn_method_id   FK → move_learn_method.id
  patch_id          (version_group_id, patch_id) → version_patch(version_group_id, id)
  change            'added' | 'removed'
```

- 메탈버스트: `poke_move`(23)에 행이 없고, 이력에 `(archaludon, metal-burst, 23, …, 1.2.0, removed)` 한 행이 있다.
- SV DLC: `poke_move`(21)에 지금처럼 행이 있고, 이력에 `(…, 21, …, 2.0.1, added)` 한 행이 있다.
- 패치는 [챔피언스 기술 저장과 패치 적용](2026-12-09-champions-move-patch.md)의 `version_patch`를 같이 쓴다. 이미 게임(`version_group_id`)별 표라 SV 패치도 넣을 수 있다.
- 패치 데이터 두 개를 비교하면 이력 행이 바로 나온다.

### 이유
- 기존 `poke_move` 67만 행과 지금 쿼리를 건드리지 않는다.
- 바뀐 것만 저장해서 행이 가장 적다.
- 원하는 화면은 현재 목록에 이력을 붙이기만 하면 된다.
- 기술 쪽(`version_move` 현재 값 + `move_change_log`)과 구조가 같다.

### 버린 안
| 안 | 버린 이유 |
|---|---|
| 기간 (`poke_move`에 `from_patch_id`·`until_patch_id`) | 빠진 기술도 `poke_move`에 남아서 **모든 쿼리에 `until is null`을 붙여야 한다**. 하나만 빠뜨려도 배울 수 없는 기술이 목록에 나온다. 기존 데이터를 건드리는 범위가 가장 크다 |
| 패치별 전체 복사 (스냅샷) | 행이 패치 수만큼 늘어난다(SV 전체면 수십만 행 × 패치 수). 무엇이 바뀌었는지는 매번 비교해서 계산해야 한다 |
| DLC·패치를 `version_group`으로 나누기 | DLC 같은 큰 단위에만 맞는다. 챔피언스 패치 8개를 버전 그룹으로 만들면 기술(`version_move`)과 단위가 어긋나고, 도감·진화 등 다른 데이터도 복사해야 한다 |

### 한계
- "1.1.0 시점 목록"처럼 **특정 패치 시점의 전체 목록**은 이력을 거꾸로 되짚어야 한다. 화면에 필요해지면 챔피언스만 스냅샷을 더하는 식으로 보완한다.

## 구현 때 정할 것
- **배우는 방법이 바뀌는 경우** (예: 레벨업 → 기술머신): 이전 방법 `removed` + 새 방법 `added` 두 행으로 적는 쪽이 단순하다. 레벨이 바뀌는 경우도 함께 정한다.
- **SV 패치 행**: DLC 이름을 보여 주려면 `version_patch`에 이름 열(예: `label`)이 필요하다.
- **검증 뷰**: 이력을 되짚은 결과가 현재 `poke_move`와 맞는지 확인한다. 기술의 `ingest.change_log_check`와 같은 역할이다.
- **챔피언스 배우는 기술의 위치**: `champions_poke_move`를 `poke_move`(23)로 합칠지 정한다. 챔피언스에는 배우는 방법·레벨이 없어서, 합치면 그 열을 어떻게 채울지 정해야 한다. 기술 쪽은 "열 구성이 같으면 한 테이블"로 합쳤다.

## 데이터 출처
- **챔피언스**: champout의 패치별 커밋(1.0.2·1.1.0·1.2.0·1.3.0)에 있는 `masterdata/waza_learn.json`을 비교하면 추가·삭제와 패치를 정확히 뽑을 수 있다.
  [챔피언스 기술 저장과 패치 적용](2026-12-09-champions-move-patch.md)의 "이번에 하지 않는 것"(1.3.0 배우는 기술·새 포켓몬 23종)과 함께 한다.
- **SV**: 패치·DLC별 배우는 기술 원본이 아직 없다. 지금 데이터는 최종 상태뿐이다. 버전별 데이터마이닝 자료나 Bulbapedia·serebii의 DLC 추가 기술 목록을 먼저 모은다.
