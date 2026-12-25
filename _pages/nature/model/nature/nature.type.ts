// 성격이 올리고 내리는 능력치 (HP는 성격의 영향을 받지 않는다). 키는 종족값 표와 같은 이름을 쓴다
type NatureStat =
  'attack' | 'defense' | 'specialAttack' | 'specialDefense' | 'speed';

// 올리는 능력치를 1.1배, 내리는 능력치를 0.9배로 바꾼다
interface Nature {
  identifier: string;
  nameKo: string;
  nameEn: string;
  nameJa: string;
  increase: NatureStat;
  decrease: NatureStat;
}

export type { Nature, NatureStat };
