import { createClient } from '@/_shared/lib/supabase/client';

import type { VersionGroup } from '../model/version-group';

// 모든 게임, 발매 순서(오래된 순)
export const getAllVersionGroups = async (): Promise<VersionGroup[]> => {
  'use cache';

  const supabase = createClient();

  const { data, error } = await supabase
    .from('version_group')
    .select(
      `
      id,
      identifier,
      nameKo:name_ko,
      nameEn:name_en,
      generation,
      sortOrder:sort_order,
      series
    `,
    )
    .order('sort_order');

  if (error) {
    throw new Error(`Failed to fetch version groups: ${error.message}`);
  }

  return data;
};
