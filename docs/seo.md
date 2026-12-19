# 검색과 공유

공개 주소는 [블로그](https://injaee.github.io/blog/)를 기준으로 생성합니다. 배포 전에는 `site` 디렉터리에서 다음 명령으로 확인합니다.

```sh
pnpm build
python3 scripts/check-seo.py
```

검사는 빌드한 HTML의 대표 URL, 설명, 제목, H1, JSON-LD, 공유 이미지와 XML을 대조합니다. GitHub Actions에서도 같은 검사를 실행합니다.

## 글 작성과 수정

- MDX 파일 경로가 공개 주소의 일부가 됩니다. 공개 후 경로를 변경하면 기존 링크를 위한 리디렉션을 함께 추가합니다.
- 제목과 설명에는 해당 글에서 다루는 구체적인 문제를 씁니다. 제목은 템플릿에서 H1으로 출력하므로 본문 소제목은 H2부터 시작합니다. 본문 이미지에는 맥락을 설명하는 대체 텍스트를 붙입니다.
- 발행 시점은 `date`입니다. 날짜만 쓰면 UTC 자정으로 처리합니다. 국내 시각을 지정할 때는 `2026-12-19T09:00:00+09:00`처럼 시간대를 포함합니다. 내용을 실질적으로 수정한 경우에만 `updated`에 수정일을 기록합니다.
- 초안과 미래 시점의 글은 공개 경로, 태그, 피드, 사이트맵에서 빠집니다. 예약 시각이 지난 뒤 빌드해야 글이 나타납니다.
- 공개 글이 없으면 Articles, 공개 태그가 없으면 태그 목록에 noindex를 적용합니다. Home과 Resume은 기본 검색 대상입니다. 404와 이전 About 주소는 제외합니다.
- 링크 공유용 PNG는 페이지 제목을 이용해 빌드할 때 생성합니다. 작성자 정보와 프로필 주소는 `src/lib/seo.ts`와 `src/lib/site.ts`에서 관리합니다.

## 공개 이후

1. HTTPS에서 [사이트맵](https://injaee.github.io/blog/sitemap.xml), [RSS](https://injaee.github.io/blog/rss.xml), [공유 이미지](https://injaee.github.io/blog/og.png)와 404 응답 상태를 확인합니다.
2. [Google Search Console](https://search.google.com/search-console/)에서 URL 접두어 속성을 등록합니다. [네이버 서치어드바이저](https://searchadvisor.naver.com/)에서도 해당 사이트의 소유 확인 가능 여부를 확인합니다. 서비스에서 HTML 메타 태그를 발급하면 content 값만 각각 `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_NAVER_SITE_VERIFICATION` 빌드 환경 변수로 전달합니다. 다시 빌드하고 공개한 뒤 인증합니다.
3. 소유 확인 후 사이트맵을 제출하고 URL 검사를 수행합니다. [리치 결과 테스트](https://search.google.com/test/rich-results)로 Resume과 발행한 글을 확인합니다. 실제 사용자 성능은 공개 후 측정합니다.
4. [robots.txt 규칙](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)에 따라 크롤러가 읽는 위치는 호스트 루트입니다. 이 프로젝트는 하위 경로에 배포하므로 도메인 루트에 접근 가능한 경우에만 기존 robots.txt의 접근 허용 여부를 확인합니다.
