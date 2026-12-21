# 우리집 분리배출

QR로 접속하는 주안동 주민용 정적 웹페이지입니다. 한국어, 중국어 간체, 일본어, 영어를 지원합니다. 브라우저 언어를 따라가며 직접 선택한 언어는 기기에 저장합니다. 지원하지 않는 언어는 한국어로 표시합니다.

## Cloudflare Pages

- GitHub 저장소 `leeju0/house-project`의 `main` 브랜치 연결
- 프레임워크 사전 설정 없음, 빌드 명령 비움
- 루트는 저장소 기본값, 빌드 출력 디렉터리는 `public`
- 배포 후 고정된 프로덕션 주소로 QR을 생성하고 휴대폰에서 스캔해 확인

## 관리

`public/index.html`을 브라우저에서 바로 열 수 있습니다. 24개 품목 그림은 `public/guide.svg`에, 품목별 예시와 안내는 `public/catalogue.js`에, 기본 문구와 구매 링크는 `public/app.js`에 있습니다. 30L와 50L는 권장 용량이며 쿠팡 버튼은 코멧 상품 페이지로 연결됩니다. 매장 재고는 실시간으로 확인하지 않습니다.

종이류를 담는 상자와 음식물 전용봉투 사용 여부는 현장 기준입니다. 게시 전 실제 수거 방식과 CU 판매 여부를 확인하세요.

- [미추홀구 재활용품 배출](https://www.michuhol.go.kr/main/content.do?sq=446)
- [미추홀구 음식물 배출](https://www.michuhol.go.kr/main/content.do?sq=445)
