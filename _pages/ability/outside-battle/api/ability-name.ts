import { createClient } from '@/_shared/lib/supabase/client';

import type { AbilityName } from '../model/outside-battle-ability';

// 특성 이름을 한 번에 조회한다. DB에 없는 identifier는 결과에서 빠진다 (addAbilityNames가 에러를 낸다)
export const getAbilityNames = async (
  identifiers: string[],
): Promise<AbilityName[]> => {
  'use cache';

  const supabase = createClient();

  const { data, error } = await supabase
    .from('ability')
    .select('identifier, nameKo:name_ko')
    .in('identifier', identifiers);

  if (error) {
    throw new Error(`Failed to fetch ability names: ${error.message}`);
  }

  return data;
};
