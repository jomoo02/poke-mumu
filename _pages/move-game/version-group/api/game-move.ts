import type { ListMove } from '@/_features/move-list';
import { createClient } from '@/_shared/lib/supabase/client';

// 게임 하나에서 쓸 수 있는 기술 (version_move.is_usable). 이름·성능·설명은 그 게임 당시 값
export const getGameMoves = async (
  versionGroupId: number,
): Promise<ListMove[]> => {
  'use cache';

  const supabase = createClient();

  const { data, error } = await supabase
    .from('version_move')
    .select(
      `
      nameKo:name_ko,
      power,
      accuracy,
      pp,
      description,
      move!inner (
        id,
        identifier,
        moveNumber:move_number
      ),
      type!inner (
        id,
        identifier,
        nameKo:name_ko
      ),
      damageClass:damage_class (
        id,
        identifier,
        nameKo:name_ko
      )
    `,
    )
    .eq('version_group_id', versionGroupId)
    .eq('is_usable', true);

  if (error) {
    throw new Error(
      `Failed to fetch moves of version group ${versionGroupId}: ${error.message}`,
    );
  }

  // 번호가 없는 기술은 목록에 그릴 수 없으므로 거른다 (/move/all과 같은 규칙)
  return data.flatMap(({ move, ...rest }) =>
    move.moveNumber == null
      ? []
      : [
          {
            ...rest,
            id: move.id,
            identifier: move.identifier,
            moveNumber: move.moveNumber,
          },
        ],
  );
};

// 첫 등장 게임이 이 게임인 기술 id (DB 뷰 move_debut: 쓸 수 있게 된 가장 이른 게임). 기술마다 한 행이라 1,000행을 넘지 않는다
export const getGameDebutMoveIds = async (
  versionGroupId: number,
): Promise<number[]> => {
  'use cache';

  const supabase = createClient();

  const { data, error } = await supabase
    .from('move_debut')
    .select('moveId:move_id')
    .eq('version_group_id', versionGroupId);

  if (error) {
    throw new Error(
      `Failed to fetch debut moves of version group ${versionGroupId}: ${error.message}`,
    );
  }

  return data.flatMap(({ moveId }) => (moveId == null ? [] : [moveId]));
};
