<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Netlify로 배포하기 (간단한 절차)

- **권장 (GUI):** Git 저장소를 Netlify에 연결하고 `build` 명령을 `npm run build`, publish 디렉터리를 `dist` 로 설정합니다. 환경변수(`GEMINI_API_KEY` 등)는 Netlify 사이트 설정의 "Site settings > Build & deploy > Environment"에서 추가하세요.
- **CLI 사용:** 로컬에서 빠르게 배포하려면 `netlify-cli`를 설치한 뒤 아래 명령을 사용합니다.

```bash
npm install -g netlify-cli
npm install
npm run build
netlify deploy --prod --dir=dist
```

- 프로젝트 루트에 이미 `netlify.toml`과 `_redirects`가 추가되어 있어 SPA 라우팅이 Netlify에서 정상 동작합니다.

> 참고: `package.json`에 `deploy:netlify`와 `deploy:netlify:build` 스크립트를 추가했습니다. CLI 설치 후 `npm run deploy:netlify:build`로 빌드+배포를 한 번에 실행할 수 있습니다.
