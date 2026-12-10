# 글자 위주 허브 페이지 참고 사례 (2026-12-10)

이미지 없이 글자 링크로 하위 페이지에 보내는 섹션 허브를 실제 사이트에서 확인했다. 확인 방법은 페이지 본문 읽기(화면 모양이 아닌 구조). Apple Developer는 클라이언트 렌더링이라 읽지 못했다.

## 사이트별

| 사이트 | 구조 | 설명 줄 | 전체 보기 / 더보기 | 기타 |
|---|---|---|---|---|
| [GOV.UK 혜택](https://www.gov.uk/browse/benefits) | "가장 많이 본" 3개 + 주제 7개. **주제 제목(h3) 자체가 링크** | 있음 + "포함: …" 한 줄 | 없음 | 상단 검색 |
| [MDN Web](https://developer.mozilla.org/en-US/docs/Web) | h2 섹션, 링크 + 설명 한 줄 목록(16개) | 있음 | 사이드바 묶음 **아래**에 "See all…" | 사이드바 묶음 제목이 링크 |
| [Stripe 문서](https://docs.stripe.com/) | "시작하기" 3묶음 + "제품별" h3(링크 아님) 아래 2~6개 | 없음 | 없음 | |
| [Vercel 문서](https://vercel.com/docs) | h2 섹션마다 3~6개, 굵은 이름 + 설명 + "Learn more →" (카드형) | 있음 | 페이지 끝 "View full sitemap" | "새 소식"은 날짜 목록 |
| [PokémonDB 기술](https://pokemondb.net/move) | h3 묶음: 세대별 9, 필터 4(설명 있음), HM 표 10 | 일부 | 없음 | 묶음 제목은 링크 아님 |
| [PokémonDB 도감](https://pokemondb.net/pokedex) | h3 묶음: 지역도감 21개 한 목록 | 일부 | 없음 | 링크 옆에 지역 이름(괄호) |
| [Serebii SV](https://www.serebii.net/scarletviolet/) | 굵은 묶음 이름 + 긴 목록(30~40개) | 없음 | 없음 | 하위 페이지는 대시로 들여씀. 사이트 메뉴에 묻힘 |
| [Linear 문서](https://linear.app/docs) | h2 11묶음, 2~13개, 들여쓴 하위 링크 | 없음 | 없음 | |
| [Tailwind 문서](https://tailwindcss.com/docs) (사이드바) | h3 18묶음, 큰 묶음은 ~30개 | 없음 | 없음 | ⌘K 검색 |
| [Hacker News 목록](https://news.ycombinator.com/lists) | 제목 없는 한 목록 16개, 링크 아래 설명 | 있음 | 없음 | |
| [Wikipedia 목차](https://en.wikipedia.org/wiki/Portal:Contents) | h2 > **h3 제목이 링크** | 일부 | 없음 | 글 수 표시, A–Z 색인 |

## 반복되는 패턴
1. **묶음 제목 + 글자 링크 목록(설명 없음)**: Stripe, Linear, Tailwind, Serebii, PokémonDB. 가장 흔하다.
2. **제목 자체가 링크 + 설명 한 줄**: GOV.UK, Wikipedia. 묶음 제목이 그 묶음의 전체 페이지 입구다.
3. **링크 + 설명 한 줄 목록**: MDN 본문, Hacker News, PokémonDB 필터.
4. **카드형(이름 + 설명 + "Learn more →")**: Vercel만.
5. **링크 옆 보조 정보**: PokémonDB 도감(지역), Wikipedia(글 수), Vercel(날짜). 대부분은 없다.
6. **전체 보기는 묶음 아래**(MDN "See all…") 또는 페이지 끝(Vercel). **제목 옆 "더보기" 버튼이나 제자리 펼치기는 본 사이트 중 없었다.**

## poke-mumu에 주는 점
- 글자 허브에서 가장 흔한 것은 1번(설명 없는 링크 목록)이고, 링크가 많은 묶음(PokémonDB 지역도감 21개, Serebii 30~40개)도 숨기지 않고 다 보여 준다.
- "일부만 보이고 전체는 다른 페이지"는 2번(제목이 링크) 또는 MDN처럼 아래 "전체 보기"로 한다.
- 이미지 없이 높이와 리듬을 주는 방법은 설명 한 줄(3번) 또는 카드형(4번)이다. 보조 정보(5번)는 드물다.
