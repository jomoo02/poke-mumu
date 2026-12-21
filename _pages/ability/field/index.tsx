import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
} from '@/_shared/ui/page-layout';

// 배틀 밖에서 효과가 있는 특성 (/ability/field). 지금은 빈 페이지:
// 데이터를 직접 입력해 레이아웃을 짠 뒤 채운다 (목적별 묶음안 A)
export default function AbilityFieldPage() {
  return (
    <PageLayoutContainer>
      <PageLayoutHeaderTitle>
        배틀 밖에서 효과가 있는 특성
      </PageLayoutHeaderTitle>
    </PageLayoutContainer>
  );
}
