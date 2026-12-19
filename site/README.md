# 블로그 앱

Node 버전은 `.nvmrc`, pnpm 버전은 `package.json`의 `packageManager`를 사용합니다. pnpm 10.6.2를 기준으로 lockfile을 관리합니다. Corepack 사용 환경에서는 `corepack enable` 후 실행할 수 있습니다.

```sh
cd site
nvm use
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

기본 개발 주소: `http://localhost:4321/blog/`.
루트 경로로 확인하려면 `SITE_BASE=/ pnpm dev`를 사용합니다.

글은 `src/content/posts/*.mdx`에 추가합니다. 필수 front matter는 `title`, `description`, `date`, `tags`이며 태그는 영문 소문자·숫자·하이픈만 사용합니다. `draft: true`인 글은 목록과 상세 경로에서 제외됩니다. MDX는 코드 실행이 가능한 신뢰된 작성자용 콘텐츠입니다.

`astro.config.mjs`의 `site`와 `base`가 배포 URL을 결정합니다. 현재는 저장소 이름 `blog`를 기준으로 합니다.

발행일과 수정일, 자동 생성되는 검색·공유 정보는 [검색 안내](../docs/seo.md)를 참고합니다.
