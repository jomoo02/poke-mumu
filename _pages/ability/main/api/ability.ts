import { createClient } from '@/_shared/lib/supabase/client';

import type { ListAbility } from '../model/ability';

// 특성 전체 (목록 카드·검색에 쓰는 값만). 이름순 정렬은 화면에서 한다 (한국어 정렬 규칙이 DB와 다르다)
export const getListAbilities = async (): Promise<ListAbility[]> => {
  'use cache';

  const supabase = createClient();

  const { data, error } = await supabase.from('ability').select(
    `
      id,
      identifier,
      abilityNumber:ability_number,
      nameKo:name_ko,
      nameEn:name_en,
      nameJa:name_ja,
      flavorText:flavor_text
    `,
  );

  if (error) {
    throw new Error(`Failed to fetch abilities: ${error.message}`);
  }

  return data;
};
