# 블로그 화면 골격

상단 메뉴는 Home · Articles · Resume 순서로 구성합니다.

| 경로 | 역할 |
| --- | --- |
| `/` | Home: 짧은 자기소개 |
| `/articles/` | Articles: 연도별 전체 글 목록, 주제 탐색 연결 |
| `/posts/[slug]/` | 글 제목, 목차, 본문, 관련 글 |
| `/tags/` | 주제 목록 |
| `/tags/[tag]/` | 주제별 글 목록 |
| `/resume/` | Resume: Career |
| `/about/` | 이전 주소. Resume으로 이동 |

상단 메뉴 오른쪽에는 테마 전환, 공통 푸터에는 LinkedIn·GitHub 프로필 아이콘을 배치합니다. 페이지 이름을 반복하는 큰 제목은 숨기고 실제 콘텐츠부터 표시합니다. 글 상세와 404의 글 목록 이동 링크는 Articles를 가리킵니다.

`SiteHeader`, `ThemeToggle`, `PostList`, `SocialLinks`를 공통 컴포넌트로 사용합니다. 디자인 기준은 `DESIGN.md`에 기록하며 배포는 개발 마지막 단계에서 진행합니다.
