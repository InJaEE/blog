# 블로그 설계

## 제품 방향

글을 읽고 탐색하는 경험이 중심인 개발 블로그입니다. 이력서는 `/resume/`에 선택적으로 추가합니다. 홈을 포트폴리오나 이력서 소개 화면으로 구성하지 않습니다. 기존 이력서 확보는 블로그 개발의 선행 조건이 아닙니다.

- `/`: Home의 짧은 소개
- `/posts/[slug]/`: 글 본문, 목차, 관련 글
- `/tags/[tag]/`: 주제별 글 목록
- `/articles/`: 연도별 전체 글
- `/search/`: 검색 (정적 인덱스 활용)
- `/resume/`: Resume 경력
- `/about/`: Resume으로 이동하는 이전 주소

## 선택 스택

Astro + TypeScript + MDX를 사용합니다. React는 의존성에 포함하지 않습니다. 글은 빌드 시 정적 HTML로 생성하고, 상호작용 기능은 필요한 시점에 추가합니다. 복잡한 UI가 생기면 Svelte island를 검토하되 기본 구조에는 추가하지 않습니다.

Astro content collections와 스키마로 글 메타데이터를 검증하며 `draft: true`인 콘텐츠는 모든 발행 경로에서 제외합니다. 현재는 정적 글과 목차를 구현했고 검색·테마·이미지 최적화 측정은 후속 과제입니다.

## 기술력을 보여줄 구현과 증거

| 주제 | 구현 | 검증 자료 |
| --- | --- | --- |
| 렌더링 설계 | 본문 정적 생성, 상호작용 단위로 클라이언트 경계 제한 | 경계 선택 ADR, 라우트별 JS 분석 |
| 로딩 성능 | 이미지 변환, 폰트 서브셋 검토, 필요한 코드 지연 로드 | 개선 전후 동일 조건 Lighthouse와 번들 보고서 |
| 접근성 | 시맨틱 문서, 키보드 검색, 포커스 복원, reduced-motion | axe 자동 검사와 키보드 수동 검증 |
| 읽기 경험 | 반응형 타이포그래피, 목차, 코드 블록, 테마 | 모바일/데스크톱 시각 확인, 테마 깜빡임 검증 |
| 콘텐츠 품질 | 타입 검증, 메타데이터, RSS, 사이트맵, canonical | 빌드 검증, 링크 검사 |
| 운영 | Actions 검증 후 정적 배포 | 타입·빌드·주요 E2E 검사 기록 |

성능 목표는 LCP 2.5초 이하, CLS 0.1 이하, INP 200ms 이하입니다. 실제 사용자 지표는 데이터가 확보된 뒤 판단하고, 초기에는 실험실 측정 조건과 한계를 명시합니다. 점수는 측정 전 달성했다고 주장하지 않습니다.

## 디렉터리 계획

- `site/src/pages/`: 페이지와 레이아웃
- `site/src/layouts/`: UI와 상호작용
- `site/src/lib/`: 콘텐츠 로딩과 메타데이터
- `site/src/content/posts/`: 발행 글 MDX
- `site/src/pages/`: 소개 및 추후 이력서
- `site/public/`: 공개 정적 자산
- `docs/decisions/`: 기술 선택과 트레이드오프 기록
- `notes/`, `sources/`, `versions/`: 배포에서 제외할 작업 자료

초안은 발행 콘텐츠 경로 밖에 둡니다. GitHub Actions는 pnpm 설치·타입 검사·정적 빌드·SEO 검사를 수행합니다. main push 또는 수동 실행에서 검사 통과 후 `site/dist`만 GitHub Pages로 배포합니다.

## 구현 순서

1. 독서 중심 디자인과 공통 컴포넌트 구현
2. MDX 글 목록·상세·태그와 콘텐츠 검증
3. 검색·테마·목차 및 접근성 구현
4. 성능 측정 후 병목 개선, 주요 동작 E2E 검사
5. GitHub Pages 배포 및 경로·직접 접근 확인
6. 이력서는 콘텐츠 준비 후 별도 페이지로 추가

## 배포 조건

현재 저장소 이름에 따른 basePath는 `/blog`입니다. 저장소 이름이나 도메인 결정 후 링크·정적 자산·canonical·RSS 경로를 한 곳의 설정에서 생성합니다. 하위 경로와 루트 경로를 모두 검증합니다.

저장소는 공개입니다. GitHub Pages 주소는 https://injaee.github.io/blog/ 입니다. 배포 사이트에 포함할 콘텐츠만 공개 산출물에 넣습니다.

## 근거와 구현 상태

- https://docs.astro.build/en/concepts/islands/
- https://docs.astro.build/en/guides/deploy/github/

기본 페이지, MDX 스키마, 태그 경로, 반응형 CSS, 404와 pnpm 기반 CI workflow를 구현했습니다. 저장소 이름은 `blog`로 변경했으며 GitHub Actions를 통한 Pages 배포를 연결했습니다. 이 문서의 성능 수치는 후속 측정 목표입니다.
