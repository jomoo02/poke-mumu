import { parseAsBoolean } from 'nuqs/server';

// 이 게임에서 처음 등장 토글 (?new=true). 꺼짐(기본)은 URL에 쓰지 않는다
const newMoveSearchParams = {
  new: parseAsBoolean.withDefault(false),
};

export { newMoveSearchParams };
