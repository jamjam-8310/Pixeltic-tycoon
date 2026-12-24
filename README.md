# 픽셀틱 타이쿤

농사, 사냥, 낚시, 채광, 벌목, 목장으로 돈을 벌고 사업을 키우는 2D 픽셀 타이쿤입니다. 설치나 빌드 없이 브라우저에서 바로 실행됩니다.

## GitHub Pages로 실행하기

1. 이 폴더의 파일을 저장소 맨 위에 올립니다.
2. 저장소의 Settings, Pages로 갑니다.
3. Source를 "Deploy from a branch", 브랜치를 `main`, 폴더를 `/ (root)`로 고르고 저장합니다.
4. 잠시 뒤 `https://jamjam-8310.github.io/Pixeltic-tycoon/`에서 열립니다.

## 로그인과 랭킹 서버

회원가입, 로그인, 랭킹은 `server` 폴더의 서버가 맡습니다. Render에서 실행하고 데이터는 MongoDB Atlas에 저장합니다.

- `render.yaml`: Render의 Blueprint 설정
- 환경 변수 `MONGODB_URI`: MongoDB 접속 주소. **Render에만 넣고 이 저장소에는 절대 올리지 마세요.**
- 환경 변수 `ALLOW_ORIGIN`: 게임을 여는 주소

## 조작법

- 컴퓨터: WASD 또는 방향키로 이동, 스페이스를 누르고 있으면 행동, 클릭하면 걸어가서 행동
- 휴대폰: 화면을 끌어 이동, 톡 눌러 행동, 오른쪽 아래 버튼을 누르고 있으면 계속 행동

## 파일

게임 전체가 `index.html` 한 파일에 들어 있습니다.
