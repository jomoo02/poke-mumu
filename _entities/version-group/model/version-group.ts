// 게임 = 버전 그룹 (스칼렛·바이올렛처럼 짝 판을 묶은 단위). 경로의 [versionGroup]은 identifier
interface VersionGroup {
  id: number;
  identifier: string;
  nameKo: string;
  nameEn: string;
  generation: number;
  // 발매 순서 (id 순서와 다르다: 에메랄드 6이 파이어레드·리프그린 7보다 뒤)
  sortOrder: number;
  // 표 모양을 가르는 계열: mainline, legends-arceus, legends-za, champions
  series: string;
}

export type { VersionGroup };
