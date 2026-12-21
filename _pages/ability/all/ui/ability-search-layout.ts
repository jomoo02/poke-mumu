import { cn } from '@/_shared/lib/cn';

// 검색창 크기: 실제 검색창(page-view)과 스켈레톤(page-view-skeleton)이 함께 쓴다.
// 'use client' 파일의 상수는 서버(스켈레톤)에서 값으로 읽히지 않아 따로 둔다.
// 특성은 툴바에 검색만 있어 lg 전까지 한 줄을 다 쓰고, lg부터는 공용 고정 폭(lg:w-80)을 따른다 (의도)
const ABILITY_SEARCH_CLASS_NAME = cn('md:w-full md:h-11 lg:h-10');

export { ABILITY_SEARCH_CLASS_NAME };
