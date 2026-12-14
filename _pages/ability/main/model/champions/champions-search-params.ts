import { parseAsBoolean } from 'nuqs/server';

// 챔피언스에서 처음 등장 토글 (?champions=true). 꺼짐(기본)은 URL에 쓰지 않는다
const championsSearchParams = {
  champions: parseAsBoolean.withDefault(false),
};

export { championsSearchParams };
