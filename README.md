# Baby Shower Quiz

React + Vite로 만든 베이비샤워 퀴즈입니다. 엄마 답변은 브라우저 `localStorage`에 저장되고 퀴즈 화면에서 공개됩니다.

## 시작하기

```bash
npm install
npm run dev
```

배포용 파일은 `npm run build`로 `dist/`에 생성됩니다. GitHub Pages 프로젝트 경로에서도 정적 파일을 찾을 수 있도록 Vite의 `base`를 상대 경로로 설정했습니다.

## GitHub Pages 배포

`main` 브랜치에 변경 사항을 push하면 GitHub Actions가 사이트를 빌드하고 Pages에 배포합니다. 처음 한 번은 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택해야 합니다. Actions가 완료되면 같은 Pages 화면에서 사이트 주소를 확인할 수 있습니다.
