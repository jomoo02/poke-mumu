// 브레드크럼을 아직 만들지 않은 모든 경로. 화면 안 이동(soft navigation)에서 맞는 슬롯이 없으면
// 이전 브레드크럼이 남으므로 여기서 비운다. 경로를 하나씩 더하면 이 파일보다 그 경로가 먼저 맞는다
// (선택 catch-all [[...catchAll]]은 화면 안 이동에서 비워지지 않아 쓰지 않는다. /는 page.tsx가 맡는다)
export default function CatchAllBreadcrumb() {
  return null;
}
