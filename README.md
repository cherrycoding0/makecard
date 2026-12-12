# 취향표 메이커 (makecard)

최애 아이돌·캐릭터·CP·배우 등의 사진을 칸에 넣어 나만의 "취향표" 이미지를 만드는 웹사이트입니다. 취향표 템플릿 10종을 제공합니다.

**배포:** [확인 필요]

![화면 캡처]()

## 기능
- **템플릿 10종:** 최애 아이돌, 캐릭터, CP, 9칸 하트, 9칸 커스텀, 배구부, 배우, 뮤지컬 배우, CP 모음, CP 2탄
- **사진 넣기:** 칸마다 사진을 올려 Cropper.js로 원하는 영역을 자른 뒤 프레임 위에 Canvas로 합성합니다. 작업 중인 사진은 localStorage에 임시 저장합니다.
- **저장과 공유:** 완성한 취향표를 PNG로 내려받고, 트위터 공유 창을 엽니다.

## 사용 기술
HTML, CSS, JavaScript(jQuery, Canvas API, localStorage), Bootstrap 4, Cropper.js, Swiper, WebUI Popover

## 직접 만든 범위
닷홈 호스팅 위에서 사이트 전체를 처음부터 직접 기획하고 만들었습니다.

- **직접 작성:** 페이지 11개(`index.html`, `favorite01~10.html`), 템플릿별 스크립트(`js/favorite01~10_new.js`: 사진 자르기, 캔버스 합성, PNG 저장, 트위터 공유, 임시 저장), 스타일(`css/favorite.css`, `css/styles.css`, `css/main.css` 등), 카드 프레임·버튼 이미지(`images/`). 저장소에는 예전 버전과 백업 스크립트도 함께 남아 있습니다.
- **외부 라이브러리:** Cropper.js, Swiper, Coloris, FlipDown, Popper, jQuery 및 플러그인, Font Awesome, destyle.css, TextImage, 폰트 파일(`css/fonts/`). Bootstrap과 jQuery 3.5.1은 CDN으로 불러옵니다.
- **호스팅 기본 파일:** 그누보드 계열 스크립트와 스타일(`js/common.js`, `wrest.js`, `certify.js`, `css/default.css` 등)은 닷홈 호스팅에 원래 들어 있던 파일이고, 사이트에서는 쓰지 않습니다.
