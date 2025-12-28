# React Vite TypeScript 프로젝트 GitHub Pages 배포 설정

이 프로젝트는 React, Vite, TypeScript를 사용하여 GitHub Pages에 배포하도록 설정되었습니다.

## 설정 단계

1.  **`gh-pages` 설치**:
    배포를 위해 `gh-pages` 패키지를 개발 의존성으로 설치했습니다. (`^6.3.0` 버전)
    ```bash
    npm install gh-pages --save-dev
    ```

2.  **`vite.config.ts` 수정**:
    `vite.config.ts` 파일에 `base` 속성을 추가하여 GitHub Pages 저장소 경로를 설정했습니다.
    ```typescript
    // https://vitejs.dev/config/
    export default defineConfig({
      base: '/git_page/', // "<저장소이름>" 부분을 실제 저장소 이름으로 변경해야 합니다.
      plugins: [react()],
    })
    ```

3.  **`package.json` 수정**:
    `package.json` 파일에 다음을 추가했습니다.
    -   `homepage`: 배포될 페이지의 URL을 지정합니다. **`<your-github-username>` 부분을 실제 GitHub 사용자 이름으로 변경해야 합니다.**
    -   `predeploy` 및 `deploy` 스크립트: 배포 과정을 자동화합니다.

    ```json
    {
      "homepage": "https://<your-github-username>.github.io/git_page",
      "scripts": {
        "predeploy": "npm run build",
        "deploy": "gh-pages -d dist"
      }
    }
    ```

## 배포 방법

1.  **GitHub 저장소 생성**:
    아직 생성하지 않았다면, GitHub에 `git_page`라는 이름으로 새로운 저장소를 생성합니다. (다른 이름으로 생성했다면 `vite.config.ts`와 `package.json`의 경로를 수정해야 합니다.)

2.  **로컬 프로젝트와 원격 저장소 연결**:
    ```bash
    git init
    git remote add origin https://github.com/<your-github-username>/git_page.git
    git add .
    git commit -m "Initial commit with GitHub Pages setup"
    git branch -M main
    git push -u origin main
    ```

3.  **배포 스크립트 실행**:
    프로젝트를 빌드하고 배포하려면 다음 명령을 실행합니다.
    ```bash
    npm run deploy
    ```
    이 명령은 `predeploy` 스크립트(`npm run build`)를 먼저 실행하여 프로젝트를 `dist` 폴더에 빌드한 다음, `deploy` 스크립트(`gh-pages -d dist`)가 `dist` 폴더의 내용을 GitHub 저장소의 `gh-pages` 브랜치에 푸시합니다.

4.  **GitHub Pages 설정 확인**:
    -   GitHub 저장소의 **Settings** > **Pages** 탭으로 이동합니다.
    -   **Branch**를 `gh-pages`로 설정하고 **/(root)** 폴더를 소스로 선택한 후 저장합니다.
    -   잠시 후 `https://<your-github-username>.github.io/git_page` 주소에 사이트가 배포된 것을 확인할 수 있습니다.