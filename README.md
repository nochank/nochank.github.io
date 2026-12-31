# nochank

https://nochank.github.io

- 약력(첫 화면): `src/profile.md`, 사진은 `src/assets/profile.jpg`
- 글: `src/content/docs/blog/<주제>/<글이름>.md`
- 주제 추가: 폴더를 만들고 `astro.config.mjs` 의 `sidebar` 에 등록
- 미리보기: `npm install` 후 `npm run dev`

글의 맨 위에는 제목과 순서를 적습니다.

```yaml
---
title: 네트워크란?
sidebar:
  order: 1
---
```

main 에 push 하면 자동으로 배포됩니다. 블로그는 [Starlight](https://starlight.astro.build) 로 만들었습니다.
