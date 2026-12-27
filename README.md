# 가은의 포트폴리오

순수 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다.
외부 라이브러리 없이 DOM 조작, 이벤트 처리, 비동기 API 연동을 직접 구현했습니다.

## 🔗 배포 URL

https://gx2un.github.io/my-portfolio/

## 🛠 사용 기술

- HTML5 (시맨틱 태그)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript (ES6+, fetch, async/await, Intersection Observer)
- GitHub API, GitHub Pages

## ✨ 주요 기능

- **반응형 레이아웃**: 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱)
- **햄버거 메뉴**: 모바일에서 메뉴 열기/닫기, 메뉴 클릭 시 자동으로 닫힘
- **부드러운 스크롤**: 네비게이션 클릭 시 해당 섹션으로 부드럽게 이동
- **다크 모드**: 테마 설정을 localStorage에 저장해 새로고침 후에도 유지
- **GitHub 프로젝트 연동**: GitHub API로 저장소 목록을 불러와 카드로 표시 (로딩/성공/에러/빈 상태 처리)
- **폼 유효성 검사**: 빈 칸, 이메일 형식 검사 및 입력 칸 아래 에러 메시지 표시
- **스크롤 애니메이션**: 섹션이 화면에 들어오면 아래에서 떠오르며 나타남

## ⚙️ 기준값

| 기능 | 기준값 |
|---|---|
| 스크롤 탑 버튼 표시 | 스크롤 300px 이상 |
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 스크롤 애니메이션 (Intersection Observer) | threshold 0.2 |

## 🔄 이벤트 → 상태 → 렌더링 흐름

1. **다크 모드**: 토글 버튼 클릭 → `theme` 상태 변경 및 localStorage 저장 → `<html>`의 `data-theme` 변경으로 전체 색상 변경
2. **GitHub API**: 페이지 로드 / 다시 시도 클릭 → `status`가 loading → success 또는 error로 변경 → Projects 섹션을 상태에 맞게 다시 그림
3. **폼 검사**: 입력 / 제출 → 칸별 에러 메시지 상태 변경 → 에러 메시지 표시 또는 숨김
4. **햄버거 메뉴**: 버튼 클릭 → nav의 `active` 클래스 토글 → 메뉴 보임 또는 숨김

## 📁 폴더 구조

​```
my-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.jpg
└── screenshots/
​```

## 📸 스크린샷

### 데스크톱
![데스크톱 화면](screenshots/desktop.png)

### 모바일
![모바일 화면](screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](screenshots/dark.png)

### 로딩 / 에러 상태
![로딩 상태](screenshots/loading.png)
![에러 상태](screenshots/error.png)
