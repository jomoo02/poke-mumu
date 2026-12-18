import type { Ability } from '@/_entities/ability';

// 특성 목록 카드 하나에 필요한 값
interface ListAbility extends Ability {
  // 카드의 보조 이름 줄과 검색에 쓴다
  nameEn: string;
  nameJa: string;
  // 게임 공식 특성 번호 (Bulbapedia #). 화면에는 없고 이름순의 동점 순서에만 쓴다
  abilityNumber: number;
}

export type { ListAbility };
