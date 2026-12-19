# InJaEE / notes

Astro + TypeScript + MDX로 만드는 개발 블로그입니다. Home에는 임시 문구를, Resume에는 경력을 담습니다. 글은 Articles에서 탐색합니다.

## 시작

```sh
cd site
nvm use
pnpm install --frozen-lockfile
pnpm dev
```

설정과 작성 방법은 [앱 안내](site/README.md), 기술 방향은 [설계 문서](docs/architecture.md)를 참고합니다.

## 구조

- `site/src/pages/`: Home, Articles, Resume, 글 상세, 태그, 404
- `site/src/content/posts/`: MDX 글
- `site/src/content.config.ts`: 콘텐츠 스키마
- `site/src/components/`: 공통 메뉴와 글 목록
- `site/src/layouts/`, `site/src/styles/`: 공통 화면과 스타일
- `docs/`: 설계와 운영 문서
- `notes/`, `sources/`, `versions/`: 기존 이력서 작업 자료 (웹 빌드에 포함하지 않음)

## GitHub Pages

push와 PR에서 빌드와 SEO 검사를 수행합니다. main에 push하거나 workflow를 수동 실행하면 검사 통과 후 site/dist를 GitHub Pages에 배포합니다. 저장소는 공개입니다. 공개 주소는 https://injaee.github.io/blog/ 입니다.

현재 준비된 기능은 MDX 글, 태그 탐색, 반응형 화면, 목차, [SEO 메타데이터, 사이트맵, RSS](docs/seo.md)입니다. 다크 모드 전환과 테마 저장을 지원하며, 사이트 내 검색·성능 측정은 후속 작업입니다. 예시 글은 실제 경력이나 측정 결과를 주장하지 않는 시작 문서입니다.

화면 구성과 탐색 동선은 [화면 골격](docs/site-structure.md)에 정리했습니다.

심플한 디자인의 기준과 참고 스킬은 [DESIGN.md](DESIGN.md)에 기록했습니다.
