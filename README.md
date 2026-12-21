# 분리수거 도우미

**[분리수거 도우미 바로가기 ↗](https://house-project.eco-guide.workers.dev/)**

**다국어 기반 공동주택 분리배출 안내 서비스**

다수의 주민이 거주하는 주상복합에서 반복적으로 발생하는 혼합 배출 문제와 주민 간 갈등을 해결하기 위해 기획했습니다. 분리배출 정보 부족과 언어 장벽을 원인으로 가정하고, 실물 사진과 다국어 안내, 인근 봉투 판매처를 제공하는 QR 기반 웹서비스를 개발하고 배포했습니다.

지원 언어는 한국어, 영어, 중국어 간체, 일본어입니다.

<p align="center">
  <img src="docs/screenshots/home.png" width="31%" alt="품목과 배출 방법을 그림으로 연결한 첫 화면">
  <img src="docs/screenshots/general.png" width="31%" alt="일반쓰레기 종량제봉투 사진">
  <img src="docs/screenshots/food.png" width="31%" alt="음식물 전용봉투 사진">
</p>

## 다른 건물에서도 활용하려면

웹페이지를 배포한 뒤 **배포 주소를 QR 코드로 만들어 출력하고 분리수거장에 붙이면 됩니다.** 같은 주소를 유지하면 안내가 바뀌어도 QR 코드를 다시 인쇄할 필요가 없습니다.

현재 예시는 인천 미추홀구 주안동 기준입니다. [배출 방법과 주변 판매점](public/app.js), [품목 예시](public/catalogue.js), [일반용 봉투](public/general.png)와 [음식물용 봉투](public/food.png) 사진을 지역에 맞게 바꿔 사용할 수 있습니다.

별도 빌드 없이 `public` 폴더를 정적 사이트로 배포합니다. Cloudflare Pages에서는 `main` 브랜치를 연결하고 빌드 명령을 비운 채 출력 폴더를 `public`으로 설정하면 됩니다.

[PC 화면 전체 보기](docs/screenshots/desktop.png)
