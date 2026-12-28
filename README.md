# 가은의 포트폴리오

코디세이 본과정 미션으로 만든 반응형 포트폴리오 웹사이트입니다.
React를 배우기 전에 DOM 조작, 이벤트 처리, 비동기 처리를 직접 익히기 위해 외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 만들었습니다.

## 🔗 배포 URL

https://gx2un.github.io/my-portfolio/

## 🛠 사용 기술

- HTML5: 시맨틱 태그, 접근성 속성(alt, label, aria-label)
- CSS3: CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, keyframes
- JavaScript (ES6+): 화살표 함수, 템플릿 리터럴, 구조분해 할당, 전개 연산자, map / filter / forEach, fetch, async/await, Intersection Observer, localStorage
- GitHub REST API, GitHub Pages

---

## 1. HTML 구조 설계

### 시맨틱 태그 선택 기준

`div`는 역할을 알 수 없는 상자라서, 각 영역이 **어떤 역할인지**를 기준으로 태그를 골랐습니다. 이렇게 하면 코드를 읽는 사람뿐 아니라 검색 엔진과 화면 읽기 프로그램도 페이지 구조를 이해할 수 있습니다.

| 태그 | 사용 위치 | 선택 기준 |
|---|---|---|
| `<header>` | 로고, 메뉴, 햄버거 버튼, 다크 모드 버튼이 있는 상단 바 | 모든 화면에서 맨 위에 반복되는 **페이지의 머리 부분** |
| `<nav>` | 섹션 이동 링크 목록 | 그중에서 **다른 위치로 이동하는 링크 묶음만** 감쌈. 로고와 버튼은 이동 메뉴가 아니라서 nav 밖에 둠 |
| `<main>` | Hero ~ Contact 전체 | 페이지마다 달라지는 **핵심 내용**. 한 페이지에 하나만 사용 |
| `<section>` | Hero, About, Skills, Projects, Contact | **주제별로 나뉜 구역**. 각각 제목(h1/h2)과 id를 가져서 메뉴 링크의 목적지가 됨 |
| `<article>` | 프로젝트 카드 | 카드 하나를 떼어 다른 곳에 놓아도 **혼자서 의미가 통하는 내용** |
| `<footer>` | 저작권, GitHub 링크 | 페이지의 **꼬리 부분** 정보 |

- 제목은 `<h1>`을 Hero 인사말에 **한 번만** 쓰고, 나머지 섹션 제목은 `<h2>`로 통일했습니다.
- 이동하는 요소(메뉴, CTA)는 `<a>`, 페이지 안에서 동작하는 요소(햄버거, 다크 모드, 폼 제출, 필터)는 `<button>`으로 구분했습니다.
- 폼은 `label`의 `for`와 입력 칸의 `id`를 맞춰 연결해서, 이름표를 눌러도 입력 칸이 선택되게 했습니다.

### viewport 설정

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- 이 태그가 없으면 휴대폰 브라우저는 페이지를 **약 980px 너비의 데스크톱 화면처럼 그린 뒤 축소**해서 보여줍니다. 그러면 화면이 실제로는 좁아도 `min-width: 768px` 미디어 쿼리가 적용되어 버려, 모바일 레이아웃이 나오지 않습니다.
- `width=device-width`로 **실제 기기 너비를 기준**으로 그리게 하고, `initial-scale=1.0`으로 처음부터 확대/축소 없이 보여주도록 했습니다. 이 설정이 있어야 아래 미디어 쿼리가 의도대로 동작합니다.

### 폴더 구조와 역할

```
my-portfolio/
├── index.html          페이지 구조 (내용)
├── css/
│   └── style.css       화면 모양 (스타일)
├── js/
│   └── main.js         동작 (이벤트, 상태, API)
├── images/
│   └── profile.jpg     사이트가 실제로 불러오는 이미지
├── screenshots/        README 전용 이미지
└── README.md
```

- **구조(HTML), 모양(CSS), 동작(JS)을 파일로 분리**해서, 하나를 고칠 때 다른 파일을 건드리지 않아도 되게 했습니다.
- `images/`는 **사이트 화면에 쓰이는 자산**입니다. HTML의 `<img src="images/...">`가 이 폴더를 불러오므로, 파일 이름이 바뀌면 사이트가 깨집니다.
- `screenshots/`는 **README 문서에만 쓰이는 자료**입니다. 사이트는 이 폴더를 불러오지 않으므로, 스크린샷을 바꾸거나 지워도 사이트에는 영향이 없습니다. 두 용도를 섞지 않으려고 폴더를 나눴습니다.

---

## 2. CSS 설계

### CSS 변수로 색상, 폰트, 간격 재사용

```css
:root {
    --color-bg: #ffffff;
    --color-text: #000000;
    --color-primary: #5385a3;
    --font-main: 'Pretendard', sans-serif;
    --spacing: 16px;
}

[data-theme="dark"] {
    --color-bg: #272b2e;
    --color-text: #fafbfc;
    --color-primary: #f08bb8;
}
```

- **한 곳만 고치면 전체가 바뀌게** 하려고 변수를 썼습니다. 예를 들어 `--color-primary`는 링크, 버튼, 스크롤 탑 버튼, 스크롤 후 헤더 배경, 스피너, 필터 버튼에 함께 쓰입니다. 포인트 색을 바꾸고 싶으면 이 값 하나만 바꾸면 됩니다.
- **다크 모드를 쉽게 만들기 위한 장치**이기도 합니다. 각 요소는 실제 색상이 아니라 `var(--color-bg)`처럼 **변수 이름만** 알고 있습니다. `[data-theme="dark"]`가 같은 변수의 **값만 덮어쓰기** 때문에, 요소마다 다크 모드 스타일을 따로 쓸 필요가 없습니다.
- **글꼴과 간격은 다크 모드 블록에 다시 쓰지 않았습니다.** 테마와 상관없이 똑같아야 하는 값이라 `:root`의 값을 그대로 쓰게 했습니다.
- 간격은 `calc(var(--spacing) * 4)`처럼 **기본 간격의 배수**로 만들어서, 페이지 전체 여백이 같은 리듬을 갖게 했습니다.

### Flexbox와 Grid 선택 이유

두 방식은 **정렬할 방향의 수**를 기준으로 나눠 썼습니다.

| | Flexbox | Grid |
|---|---|---|
| 기준 | **한 방향**(가로 한 줄 또는 세로 한 줄)으로 나열 | **가로와 세로 두 방향**으로 바둑판 배치 |
| 적용 위치 | 헤더(로고 / 메뉴 / 버튼), 메뉴 목록, 폼 입력 그룹, 카드 내부, 카드 정보 줄, 필터 버튼 | 프로젝트 카드 목록 |
| 이유 | 항목 수가 적고 한 줄로 놓으면 되며, `justify-content: space-between`으로 **양 끝 정렬**이 쉬움 | 카드 개수가 API 결과에 따라 바뀌고, 줄이 넘어가도 **칸 너비가 맞아야** 함 |

```css
/* Flexbox: 로고는 왼쪽, 메뉴는 오른쪽 */
header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

/* Grid: 카드 개수와 화면 너비에 따라 열 수가 자동으로 바뀜 */
#project-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
```

- `repeat(auto-fit, minmax(250px, 1fr))`은 "카드를 **최소 250px**로 들어갈 수 있는 만큼 한 줄에 놓고, 남는 공간은 **똑같이 나눠라**"라는 뜻입니다. 그래서 미디어 쿼리 없이도 모바일 1열, 태블릿 2열, 데스크톱 3열처럼 자동으로 바뀝니다.
- 로딩, 에러, 빈 상태 메시지는 `grid-column: 1 / -1`로 **한 줄을 통째로** 쓰게 해서, 카드 한 칸처럼 옆으로 밀리지 않게 했습니다.

### 반응형: 모바일 퍼스트

**기본 CSS를 모바일 기준으로 먼저 쓰고**, 화면이 넓어질 때 바뀌는 부분만 `min-width` 미디어 쿼리로 덧붙였습니다.

| 화면 | 조건 | 적용 내용 |
|---|---|---|
| 모바일 | 기본 (767px 이하) | 메뉴 숨김, 햄버거 버튼 표시, 카드 1열 |
| 태블릿 | `@media (min-width: 768px)` | 메뉴 가로로 표시, 햄버거 버튼 숨김 |
| 데스크톱 | `@media (min-width: 1024px)` | 섹션 최대 너비 1000px + 가운데 정렬, Hero 제목 크게 |

**브레이크포인트 근거**
- **768px**: 일반적인 태블릿 세로 화면의 너비입니다. 이보다 좁으면 로고, 메뉴 4개, 다크 모드 버튼을 한 줄에 놓을 공간이 부족해서 이 지점에서 메뉴를 햄버거로 바꿨습니다.
- **1024px**: 일반적인 태블릿 가로 화면과 작은 노트북의 너비입니다. 이보다 넓으면 글 한 줄이 너무 길어져 읽기 어려워서, 내용 너비를 1000px로 제한하고 가운데로 모았습니다.

**모바일 CSS를 먼저 두는 이유**
- **점진적 확장**: 가장 작은 화면에서 꼭 필요한 것만 먼저 만들고, 공간이 생길 때 기능과 배치를 **더하는** 방식이라 코드가 단순합니다. 미디어 쿼리 안에는 "바뀌는 것"만 쓰면 됩니다.
- **성능**: 휴대폰은 화면이 작고 처리 성능과 네트워크가 데스크톱보다 약한 경우가 많습니다. 모바일 퍼스트로 쓰면 휴대폰은 **기본 스타일만** 적용하고, 큰 화면용 규칙은 조건이 맞을 때만 추가로 적용합니다. 반대로 데스크톱부터 쓰면 휴대폰이 큰 화면 스타일을 먼저 적용한 뒤 다시 **덮어써야** 합니다.

---

## 3. JavaScript 설계

### 인라인 코드를 쓰지 않은 이유

- HTML에 `style="..."`이나 `onclick="..."`을 쓰지 않고, 스타일은 `style.css`, 동작은 `main.js`의 `addEventListener`로만 연결했습니다.
- **유지보수성**: 모양을 고칠 땐 CSS만, 동작을 고칠 땐 JS만 보면 됩니다. 같은 스타일이나 동작이 여러 곳에 필요해도 class 하나로 재사용할 수 있어서, 한 곳을 고치면 전체에 반영됩니다.
- JS는 스타일 값을 직접 바꾸지 않고 **class만 붙였다 뗍니다**(`active`, `show`, `scrolled`, `visible`, `invalid`). 실제 모양은 CSS가 정하므로, 디자인을 바꿔도 JS는 고칠 필요가 없습니다.
- **이벤트 위임**: 필터 버튼은 API 결과에 따라 `innerHTML`로 **다시 만들어지는** 요소입니다. 버튼마다 이벤트를 걸면 다시 그릴 때마다 새로 연결해야 해서, 항상 존재하는 부모(`#filter-buttons`)에 이벤트를 **한 번만** 걸고 `event.target.closest('.filter-btn')`로 어떤 버튼이 눌렸는지 찾게 했습니다.
- `<script defer>`로 연결해서, **HTML을 모두 읽은 뒤에** JS가 실행되게 했습니다. JS가 찾을 요소가 먼저 만들어져 있어야 하기 때문입니다.

### 이벤트 → 상태 변경 → 화면 업데이트

모든 기능은 같은 흐름으로 만들었습니다. **이벤트 처리 코드는 상태만 바꾸고, 화면은 렌더링 함수가 상태를 보고 그립니다.**

| 기능 | 이벤트 | 상태 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 click | `theme` (`'light'` / `'dark'`) + localStorage | `applyTheme()`이 `<html data-theme>`과 버튼 아이콘 변경 |
| 프로젝트 | 페이지 로드, 다시 시도 click | `projectState.status`, `repos` | `renderProjects()`가 스피너 / 카드 / 에러 / 빈 메시지 중 하나를 그림 |
| 언어 필터 | 필터 버튼 click | `projectState.filter` | `renderProjects()`가 필터된 카드만 다시 그림 |
| 폼 검사 | 입력 칸 input, 폼 submit | 칸별 에러 메시지 | 에러 메시지 표시/숨김, 입력 칸 빨간 테두리 |
| 햄버거 메뉴 | 버튼 click | nav의 `active` class | 메뉴 보임/숨김 |

### 상태 객체를 쓰는 이유 (상태 중앙화)

```javascript
let projectState = { status: 'loading', repos: [], filter: 'all' };
```

- Projects 영역의 화면은 **로딩 중인지, 받아온 데이터가 무엇인지, 어떤 필터가 선택됐는지** 세 가지로 결정됩니다. 이 값들이 여러 변수에 흩어져 있으면, 하나를 바꾸고 다른 하나를 깜빡해서 화면과 데이터가 어긋나기 쉽습니다. 그래서 **한 객체에 모았습니다.**
- 상태를 바꿀 때는 항상 `projectState = { ...projectState, 바꿀값 }`처럼 **새 객체로 통째로 교체**하고, 바로 `renderProjects()`를 부릅니다.
- `renderProjects()`는 **오직 `projectState`만 보고** 화면을 그립니다. 그래서 "상태가 같으면 화면도 항상 같다"는 규칙이 생기고, 화면이 왜 이렇게 보이는지는 상태 객체 하나만 확인하면 알 수 있습니다.
- **다시 그리는 시점(재렌더 트리거)이 정해져 있어서 예측할 수 있습니다.** Projects 화면은 다음 네 경우에만 바뀝니다.
  1. 요청 시작 (`status: 'loading'`)
  2. 요청 성공 (`status: 'success'`, `repos` 채움)
  3. 요청 실패 (`status: 'error'`)
  4. 필터 버튼 클릭 (`filter` 변경)
- 이 구조는 React의 `state`와 렌더링 개념과 같습니다. React는 상태가 바뀌면 자동으로 다시 그려주는데, 이 프로젝트에서는 그 연결을 `renderProjects()` 호출로 직접 했습니다.

### 다크 모드 초기 적용 흐름

페이지가 열리면 사용자가 아무것도 누르기 전에 다음 순서로 테마를 정합니다.

```javascript
const getInitialTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

let theme = getInitialTheme();
applyTheme();
```

1. **저장된 설정 확인**: `localStorage`에 `theme`이 있으면 그 값을 씁니다. 사용자가 직접 고른 설정이 가장 우선입니다.
2. **시스템 설정 확인**: 저장된 값이 없으면(처음 방문) `prefers-color-scheme`으로 운영체제가 다크 모드인지 확인합니다.
3. **기본값**: 둘 다 해당하지 않으면 `'light'`입니다.
4. **즉시 적용**: 정해진 값으로 `applyTheme()`을 **바로 한 번** 호출해서, `<html>`에 `data-theme`을 붙이고 버튼 아이콘(🌙/☀️)을 맞춥니다.
5. **이후 클릭 시**: 상태를 반대로 바꾸고 → `localStorage`에 저장하고 → `applyTheme()`을 다시 호출합니다. 저장했기 때문에 새로고침해도 1번에서 같은 값을 꺼내 유지됩니다.

### GitHub API와 상태별 UI

`fetch`와 `async/await`로 `https://api.github.com/users/gx2un/repos?sort=updated`를 호출하고, `try/catch`로 에러를 처리했습니다.

| 상태 | 나타나는 조건 | 화면 |
|---|---|---|
| 로딩 | 페이지가 열려 요청을 보낸 직후, 또는 다시 시도를 누른 직후 | 스피너 + "로딩 중..." |
| 성공 | 응답이 정상(`response.ok`)이고 표시할 저장소가 있음 | 언어 필터 버튼 + 카드 목록 |
| 에러 | 네트워크 오류, 없는 사용자(404), **시간당 60회 호출 제한 초과(403)** 등 응답이 정상이 아닐 때 | "프로젝트를 불러올 수 없습니다." + 다시 시도 버튼 |
| 빈 상태 | 요청은 **성공**했지만 아래 경우에 해당할 때 | "표시할 프로젝트가 없습니다." |

**빈 상태가 나타나는 조건**
- 계정에 **공개 저장소가 하나도 없어서** API가 빈 배열 `[]`을 돌려준 경우
- 저장소는 있지만 **모두 다른 사람 저장소를 복사한 fork**라서 제외하고 나면 남는 것이 없는 경우
- 선택한 **언어 필터에 맞는 저장소가 없는** 경우

에러와 빈 상태를 구분한 이유: 에러는 "가져오는 데 **실패**한 것"이라 다시 시도가 의미 있지만, 빈 상태는 "가져오는 데 **성공했는데 내용이 없는** 것"이라 다시 시도해도 결과가 같기 때문입니다.

`fetch`는 404나 403 응답도 "답장은 받았다"고 보고 에러를 내지 않으므로, `if (!response.ok) throw new Error(...)`로 **직접 실패로 처리**해서 `catch`로 보냈습니다.

### 배열 메서드 활용

렌더링 전에 데이터를 **거르고(filter) → 바꾸는(map)** 단계를 거칩니다.

```javascript
const getVisibleRepos = () => {
    const { repos, filter } = projectState;
    const ownRepos = repos.filter((repo) => !repo.fork);
    if (filter === 'all') return ownRepos;
    return ownRepos.filter((repo) => repo.language === filter);
};

projectList.innerHTML = getVisibleRepos().map(createCard).join('');
```

| 메서드 | 사용 위치 | 역할 |
|---|---|---|
| `filter` | `getVisibleRepos()` | 1단계: fork 저장소 제외 → 2단계: 선택한 언어만 남기기 |
| `map` | 카드 렌더링, 필터 버튼 만들기 | 저장소 데이터 → 카드 HTML, 언어 목록 → 버튼 HTML |
| `forEach` | 메뉴 링크, 폼 입력 칸, 섹션 감시 | 여러 요소에 같은 이벤트나 설정을 반복 적용 |
| `every` | 폼 제출 | 모든 칸의 검사 결과가 통과인지 확인 |

- **구조분해 할당**: `const createCard = ({ name, description, html_url, language, stargazers_count }) => ...`처럼 API가 주는 수십 개 항목 중 **필요한 5개만** 꺼내 씁니다.
- **템플릿 리터럴**: 백틱(`` ` ``) 안에 `${name}`처럼 값을 끼워 넣어 카드 HTML을 만듭니다.
- 언어 목록은 `new Set()`으로 **중복을 없앤 뒤** 버튼으로 만들었고, 언어 정보가 없는 저장소는 제외했습니다.

### 폼 유효성 검사 적용 범위

브라우저 기본 검사 말풍선 대신 직접 만든 메시지를 보여주기 위해 `<form novalidate>`로 기본 검사를 끄고 JS로 검사했습니다.

| 칸 | 검사 규칙 | 에러 메시지 |
|---|---|---|
| 이름 | 앞뒤 공백을 지우고(`trim`) 비어 있으면 실패 | 이름을 입력해주세요. |
| 이메일 | 비어 있으면 실패 → 아니면 `글자@글자.글자` 형식(정규식)이 아니면 실패 | 이메일을 입력해주세요. / 올바른 이메일 형식이 아닙니다. |
| 메시지 | 앞뒤 공백을 지우고 비어 있으면 실패 | 메시지를 입력해주세요. |

**언제, 어디까지 검사하는지**
- **실시간 검사 (`input` 이벤트)**: 한 글자 입력할 때마다 **지금 입력 중인 칸 하나만** 검사합니다. 다른 칸은 건드리지 않아서, 아직 손대지 않은 칸에 에러가 미리 뜨지 않습니다. 에러가 있던 칸을 올바르게 고치면 메시지가 **즉시 사라집니다.** 입력을 다시 시작하면 이전 성공 메시지도 지웁니다.
- **제출 검사 (`submit` 이벤트)**: `event.preventDefault()`로 새로고침을 막고, **세 칸을 모두** 검사해서 한 번에 모든 에러를 보여줍니다. 모두 통과해야 성공 메시지를 보여주고 폼을 비웁니다.
- 공백만 입력한 경우도 `trim()` 때문에 빈 칸으로 처리됩니다.
- 에러 메시지는 각 입력 칸 **바로 아래**에 표시하고, 해당 칸에 `invalid` class를 붙여 테두리를 빨갛게 바꿉니다.

---

## ⚙️ 기준값

| 기능 | 기준값 | 이유 |
|---|---|---|
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 이상 | 첫 화면(Hero)을 어느 정도 지나 "돌아갈 필요"가 생겼을 때 보이도록 |
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 | 헤더 높이 정도만 내려가도 본문과 겹치므로, 그때부터 배경과 그림자로 구분 |
| 스크롤 애니메이션 | Intersection Observer **threshold 0.2** | 섹션이 20% 이상 보일 때 나타나야, 너무 일찍(아직 안 보일 때) 끝나버리지 않음 |

- 스크롤 애니메이션은 `scroll` 이벤트 대신 **Intersection Observer**를 써서, 스크롤할 때마다 계산하지 않고 요소가 화면에 들어오는 순간에만 실행되게 했습니다. 한 번 나타난 섹션은 `unobserve`로 감시를 멈춥니다.
- `fade-in` class를 HTML에 직접 쓰지 않고 JS로 붙여서, JS가 실패해도 섹션이 투명한 채로 남지 않게 했습니다.

---

## 📸 스크린샷

### 데스크톱
![데스크톱 화면](screenshots/desktop.png)

### 모바일 (햄버거 메뉴)
![모바일 화면](screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](screenshots/dark.png)

### 인터랙션 동작 확인 (햄버거 메뉴 · 부드러운 스크롤 · 맨 위로 버튼)

| 기능 | 동작 전 | 동작 후 |
|---|---|---|
| 햄버거 메뉴 (모바일) | ![햄버거 닫힘](screenshots/hamburger-closed.png) | ![햄버거 열림](screenshots/hamburger-open.png) |
| 부드러운 스크롤 (메뉴 Contact 클릭) | ![클릭 전](screenshots/smooth-before.png) | ![Contact로 이동](screenshots/smooth-after.png) |
| 맨 위로 버튼 (300px 이상 스크롤) | ![버튼 표시](screenshots/scroll-top-show.png) | ![맨 위로 이동](screenshots/scroll-top-after.png) |

- **햄버거 메뉴**: ☰ 클릭 → nav에 `active` class 추가 → 메뉴 표시. 다시 클릭하면 숨김.
- **부드러운 스크롤**: 메뉴 링크 클릭 → `scroll-behavior: smooth`로 해당 섹션까지 부드럽게 이동하고, 모바일에서는 메뉴가 자동으로 닫힘.
- **맨 위로 버튼**: 300px 이상 스크롤하면 `show` class가 붙어 ↑ 버튼 표시 → 클릭하면 `scrollTo({ top: 0 })`로 맨 위로 이동하고 버튼이 다시 숨겨짐.

### 프로젝트 언어 필터
![언어 필터](screenshots/filter.png)

### 로딩 / 에러 상태
![로딩 상태](screenshots/loading.png)
![에러 상태](screenshots/error.png)
