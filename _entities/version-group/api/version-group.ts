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

// identifier(경로의 [versionGroup])로 게임 하나. 없으면 null
export const getVersionGroup = async (
  identifier: string,
): Promise<VersionGroup | null> => {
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
    .eq('identifier', identifier)
    .maybeSingle();

  if (error) {
    throw new Error(
      `Failed to fetch version group "${identifier}": ${error.message}`,
    );
  }

  return data;
};
