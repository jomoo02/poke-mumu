import SortKeyDrawer from './sort-key-drawer';
import SortKeyMenu from './sort-key-menu';
import type { SortKeySelectProps } from './sort-props';

// 정렬 기준 [⇅ 도감번호]: md 미만은 드로어, md~lg는 메뉴 (트리거는 CSS로 하나만 보인다)
function SortKeySelect<K extends string>(props: SortKeySelectProps<K>) {
  const label =
    props.options.find(({ key }) => key === props.value)?.label ?? '';

  return (
    <>
      <SortKeyDrawer {...props} label={label} />
      <SortKeyMenu {...props} label={label} />
    </>
  );
}

export { SortKeySelect };
