# 분리수거 도우미

**버릴 물건과 닮은 그림을 누르면 어디에 담아야 하는지 알 수 있어요.**<br>
인천 미추홀구 주안동 주민을 위한 안내 페이지입니다. 분리수거장에 붙인 QR 코드를 휴대폰 카메라로 찍으면 앱 설치나 로그인 없이 열립니다.

<p align="center">
  <img src="docs/screenshots/home.png" width="31%" alt="종이류, 재활용품, 일반쓰레기, 음식물쓰레기를 그림으로 보여 주는 첫 화면">
  <img src="docs/screenshots/general.png" width="31%" alt="흰색 일반쓰레기 종량제봉투 사진과 일반쓰레기 예시">
  <img src="docs/screenshots/food.png" width="31%" alt="노란색 음식물 전용봉투 사진과 음식물쓰레기 예시">
</p>

## 어디에 담으면 되나요?

| 종류 | 이런 물건을 버릴 때 | 담을 곳 |
| --- | --- | --- |
| 종이류 | 종이백, 신문, 책 | 아무 종이 상자 |
| 재활용품 | 페트병, 플라스틱 배달 용기, 캔 | 종류별로 따로 투명봉투에 담기 |
| 일반쓰레기 | 휴지, 닭뼈, 달걀 껍데기 | 흰색 종량제봉투 |
| 음식물쓰레기 | 남은 밥, 반찬, 바나나 껍질 | 노란색 음식물 전용봉투에 담아 음식물 수거통으로 |

**예를 들어 치킨을 먹고 남은 뼈는 일반쓰레기예요.** 일반쓰레기 카드를 누르면 실제 봉투 사진과 함께 헷갈리기 쉬운 품목을 더 볼 수 있어요.

화면 위에서 **KO 한국어 · EN English · CH 简体中文 · JA 日本語** 중 하나를 선택하세요. 처음에는 브라우저 언어에 맞춰 열리고, 직접 고른 언어는 다음 방문에도 유지됩니다.

## 봉투는 어디에서 살 수 있나요?

- **종량제봉투와 음식물 전용봉투**는 [CU 주안수석점](https://map.naver.com/p/search/CU%20주안수석점)에서 문의하세요. 주안동 804-32 1층입니다. 한국어로 주문하기 어려우면 화면에 나온 구매 문구를 직원에게 보여 주세요.
- **재활용 투명봉투**는 [쿠팡에서 코멧 분리수거 봉투 보기](https://www.coupang.com/vp/products/8350616562?itemId=25225000919&vendorItemId=92221275412)를 눌러 확인하세요. 30L와 50L는 추천 크기입니다. 구매 전에 상품 옵션을 확인하세요.

### 미추홀구청 공식 배출 안내

이 페이지는 우리 건물의 분리수거 방식을 안내합니다. 구청의 자세한 기준은 아래에서 확인할 수 있어요.

[재활용품](https://www.michuhol.go.kr/main/content.do?sq=446) · [음식물쓰레기](https://www.michuhol.go.kr/main/content.do?sq=445) · [비닐류](https://www.michuhol.go.kr/main/content.do?sq=1595)

<details>
<summary><strong>PC 화면 전체 보기</strong></summary>

![네 가지 분류와 봉투 구매처, 미추홀구청 공식 안내가 담긴 PC 화면](docs/screenshots/desktop.png)

</details>

<details>
<summary><strong>운영자를 위한 배포 및 수정 방법</strong></summary>

### 미리보기와 배포

저장소를 내려받아 `public/index.html`을 브라우저에서 열면 됩니다. 별도 설치나 빌드가 필요 없습니다.

| Cloudflare Pages 설정 | 값 |
| --- | --- |
| GitHub 저장소 | `leeju0/house-project` |
| 프로덕션 브랜치 | `main` |
| 프레임워크 | 없음 |
| 빌드 명령 | 비워 두기 |
| 루트 디렉터리 | 저장소 기본값 |
| 빌드 출력 디렉터리 | `public` |

배포 후 고정된 프로덕션 주소로 QR 코드를 만드세요. 인쇄하기 전에 휴대폰으로 스캔해 언어 전환과 봉투 사진, 구매처 링크를 확인하세요.

### 안내 내용 수정

| 바꿀 내용 | 파일 |
| --- | --- |
| 네 언어의 문구, 편의점 위치, 구매처와 구청 링크 | [app.js](public/app.js) |
| 카테고리별 품목 목록 | [catalogue.js](public/catalogue.js) |
| 품목 그림 24개 | [guide.svg](public/guide.svg) |
| 상자와 투명봉투 그림 | [box.svg](public/box.svg), [clear.svg](public/clear.svg) |
| 실제 봉투 사진 | [general.jpg](public/general.jpg), [food.jpg](public/food.jpg) |

다른 건물에서 사용할 때는 현장 수거 방식과 봉투 판매처를 먼저 확인하세요. 매장 재고는 실시간으로 표시되지 않습니다.

</details>
