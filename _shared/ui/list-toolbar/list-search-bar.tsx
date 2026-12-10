'use client';

import { useRef } from 'react';
import Form from 'next/form';
import { usePathname } from 'next/navigation';
import { SearchIcon, XIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';
import { useSearchInput } from '@/_shared/lib/search-input';
import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/_shared/ui/input-group';

interface ListSearchBarProps {
  // 안내 글자. '이름'이 들어가면 '이'와 '름' 사이에 폭 없는 공백(U+200B)을 둔다:
  // iOS Safari가 '이름'을 보고 키보드 위에 연락처 자동 완성을 띄우는 것을 막는다
  placeholder: string;
  // 접근 이름 ('기술 검색')
  label: string;
  className?: string;
}

// 검색어(?search=)는 URL 상태라 부모에게서 받지 않고 훅으로 읽는다
export default function ListSearchBar({
  placeholder,
  label,
  className,
}: ListSearchBarProps) {
  const { keyword, setKeyword } = useKeywordParam();
  const pathname = usePathname();

  const { value, onChange, onCompositionEnd, clear } = useSearchInput({
    value: keyword,
    onCommit: setKeyword,
  });

  const inputRef = useRef<HTMLInputElement>(null);

  return (
    /**
     * 검색은 입력하는 즉시 반영된다 (필터와 같다). form은 Enter(모바일 키보드의 '검색' 키)를 받기 위한 것:
     * 이미 반영된 상태라 새로 할 일은 없고, 입력창에서 포커스를 빼 모바일 키보드를 닫아 결과가 보이게 한다.
     * 조합 중(한글)이던 글자는 포커스가 빠지며 조합이 끝나 onCompositionEnd로 반영된다.
     * 제출로 이동하지는 않는다 (preventDefault): action으로 이동하면 URL의 필터·정렬이 빠진다.
     * role="search": 보조기술의 '검색' 랜드마크
     */
    <Form
      action={pathname}
      // 제출로 이동하지 않으므로 미리 받지 않는다
      prefetch={false}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        inputRef.current?.blur();
      }}
      className={cn('min-w-0', className)}
    >
      <InputGroup className="h-full">
        <InputGroupAddon align="inline-start">
          <SearchIcon aria-hidden className="size-4.75" />
        </InputGroupAddon>
        <InputGroupInput
          ref={inputRef}
          // 빈 결과의 초기화가 포커스를 돌려줄 곳 (focusListSearchInput)
          data-list-search-input
          type="search"
          name="search"
          placeholder={placeholder}
          className="h-full [&::-webkit-search-cancel-button]:appearance-none"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onCompositionEnd={onCompositionEnd}
          autoComplete="off"
          enterKeyHint="search"
          aria-label={label}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={() => {
              clear();
              inputRef.current?.focus();
            }}
            aria-label="검색어 지우기"
            size="icon-sm"
            className={
              value === '' ? 'hidden' : 'flex rounded-lg cursor-pointer'
            }
          >
            <XIcon className="size-5" aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Form>
  );
}

// 목록 검색창으로 포커스를 옮긴다 (필터가 없는 목록의 빈 결과 초기화 뒤)
export function focusListSearchInput() {
  document.querySelector<HTMLElement>('[data-list-search-input]')?.focus();
}
