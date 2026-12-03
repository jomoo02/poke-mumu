'use client';

import { useRef } from 'react';
import Form from 'next/form';
import { SearchIcon, XIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';
import { useSearchInput } from '@/_shared/lib/search-input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/_shared/ui/input-group';

import { useKeywordParam } from '../model/search';

const SEARCH_PLACEHOLDER = '기술 이\u200B름으로 검색';

interface SearchBarProps {
  className?: string;
}

export default function SearchBar({ className }: SearchBarProps) {
  const { keyword, setKeyword } = useKeywordParam();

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
     * action·name은 hydration 전에 Enter를 눌렀을 때만 쓰인다 (/move?search=검색어로 이동).
     * 이후에는 preventDefault로 이동을 막는다: 이동하면 URL의 필터·정렬이 빠진다.
     * role="search": 보조기술의 '검색' 랜드마크
     */
    <Form
      action="/move"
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
          type="search"
          name="search"
          placeholder={SEARCH_PLACEHOLDER}
          className="h-full [&::-webkit-search-cancel-button]:appearance-none"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onCompositionEnd={onCompositionEnd}
          autoComplete="off"
          enterKeyHint="search"
          aria-label="기술 검색"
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
