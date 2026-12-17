<h1 align="center">나를 소개하는 웹페이지 처음부터 만들기</h1>
<p align="center">HTML · CSS · Vanilla JavaScript로 구현한 개인 포트폴리오</p>
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=github&logoColor=white)
웹사이트 바로가기 · GitHub 저장소
프레임워크 없이 웹의 의미 구조, 반응형 디자인, 이벤트 처리, 상태 관리, 외부 API 연동 및 공개 배포를 실습한 프로젝트입니다.
항목	내용
분야	AI/SW 기초
구분	웹 기초와 프론트엔드
학습시간	80시간
필수/선택	필수
개발 환경	Windows, VS Code, Live Server, Chrome
Git	2.56.1.windows.2
배포	GitHub Pages · `main` · `/(root)` · HTTPS
목차
실행 방법
프로젝트 구조
주요 기능
HTML 및 접근성
CSS 및 반응형 디자인
JavaScript 및 이벤트 처리
상태 관리와 렌더링
GitHub API 연동
Contact 폼
선택 과제
오류 해결
배포 및 테스트
실행 화면 및 증빙
평가 기준별 구현 근거
학습 성과 및 개선 방향
<br>
---
<br>
1. 실행 방법
```bash
git clone https://github.com/caterina1974/my-portfolio.git
cd my-portfolio
```
VS Code에서 폴더를 열고 `index.html`을 Live Server로 실행합니다.
별도의 npm 설치나 빌드 과정은 없습니다.
API 조회 및 이메일 전송에는 인터넷 연결이 필요합니다.
<br>
---
<br>
2. 프로젝트 구조
```text
my-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.jpg
├── screenshots/       # 실습 및 배포 증빙 22개
└── README.md
```
파일	역할
`index.html`	콘텐츠와 의미 구조
`css/style.css`	디자인과 레이아웃
`js/main.js`	이벤트, 상태 관리, API 및 DOM 갱신
`images/profile.jpg`	프로필 사진
`screenshots/`	실행 및 테스트 증빙
`README.md`	실행 방법과 설계 근거
구조·표현·동작을 분리하여 가독성, 재사용성, 유지보수성을 높였습니다.
<br>
---
<br>
3. 주요 기능
영역	구현 내용
Hero	인사말, 이름, 타이핑 효과, 프로젝트 보기 및 연락하기 CTA
About	프로필 사진과 자기소개
Skills	기술 카드
Projects	GitHub API 기반 카드 및 언어 필터
Contact	입력 검증 및 실제 이메일 전송
공통 UI	반응형 메뉴, 다크 모드, 스크롤 효과, 상단 이동 버튼
<br>
---
<br>
4. HTML 및 접근성
시맨틱 태그	선택 이유
`header`, `nav`	상단 소개 및 탐색 링크
`main`, `section`	핵심 콘텐츠와 주제별 영역
`article`	독립적인 소개·기술·프로젝트 카드
`footer`	저작권 및 GitHub 링크
태그는 외형이 아닌 콘텐츠의 의미에 따라 선택합니다.
프로필 이미지에 `alt`, 폼에 `label`의 `for/id` 연결과 `required`, `aria-describedby`를 적용했습니다.
상태 메시지는 `role="status"`, `aria-live`를 사용하고 메뉴와 필터에는 `aria-expanded`, `aria-pressed`를 적용했습니다.
외부 CSS와 `defer`가 적용된 JS를 연결하여 HTML 파싱 후 스크립트를 실행합니다.
<br>
---
<br>
5. CSS 및 반응형 디자인
`:root`에 `--color-primary`, `--font-main` 등 공통 변수를 정의하고 `[data-theme="dark"]`에서 테마별 값을 재정의합니다. 중복 선언을 줄이고 일관된 디자인을 유지합니다.
Flexbox는 로고, 메뉴, 버튼 등 한 축 정렬에 사용하고 Grid는 기술 및 프로젝트 카드의 행·열 배치에 사용합니다.
카드에는 `box-shadow`, `hover`, `transition`을 적용합니다.
화면 너비	설계
기본 모바일	세로 배치 및 햄버거 메뉴
768px 이상	태블릿 레이아웃 확장
1024px 이상	데스크톱 레이아웃 확장
`viewport` 설정과 `min-width` 미디어 쿼리를 사용합니다. 데스크톱 프로젝트 그리드는 `repeat(auto-fit, minmax(280px, 1fr))`로 구성합니다. 모바일 퍼스트는 작은 화면부터 점진적으로 확장하는 데 유리하지만 다운로드 용량이나 속도 향상을 자동으로 보장하지는 않습니다.
<br>
---
<br>
6. JavaScript 및 이벤트 처리
기술	적용 사례
`const`, `let`	DOM 참조 및 변경 상태
`querySelector`, `querySelectorAll`	DOM 요소 선택
`addEventListener`	click, scroll, input, submit
`classList.add/remove/toggle`	메뉴, 오류, 애니메이션
`textContent`, `innerHTML`	메시지 및 카드 갱신
`preventDefault`	기본 폼 제출 방지
화살표 함수, 템플릿 리터럴, 구조분해 할당	콜백, API URL, 카드 및 데이터 추출
`map`, `filter`, `forEach`	카드 변환, 데이터 선택, 반복 작업
`async/await`, `try/catch`	비동기 API 요청
<br>
6.1. 이벤트 위임 — 평가 #9
인라인 `onclick` 대신 `addEventListener()`를 사용하여 HTML과 동작을 분리합니다.
여러 리스너 등록이 가능하고 동일한 함수 참조로 `removeEventListener()`를 사용할 수 있습니다.
언어 필터는 부모 `projectFilters`에 click 리스너 하나를 등록합니다.
버블링된 이벤트에서 `event.target.closest("button[data-language]")`로 버튼을 찾고 `contains`로 소속을 검사합니다.
버튼을 재생성해도 부모 리스너가 유지되며 선택 상태와 포커스를 복원합니다.
모든 이벤트가 버블링되는 것은 아니므로 직접 등록과 위임을 구분합니다.
<br>
6.2. 메뉴와 스크롤
기능	처리 방식
햄버거 메뉴	`classList.toggle("active")`, 링크 선택 시 닫기
앵커 이동	부드러운 스크롤
헤더	60px 이상에서 배경 및 그림자 변경
상단 이동	300px 이상에서 버튼 표시
등장 효과	`IntersectionObserver`, `threshold: 0.2`, 등장 후 관찰 해제
<br>
---
<br>
7. 상태 관리와 렌더링
<br>
7.1. STATE 중앙화 — 평가 #14
```js
const STATE = {
    projectState: "loading",
    allProjects: [],
    selectedLanguage: ""
};
```
관련 상태를 하나의 객체에 묶어 동일한 데이터 원천을 참조하도록 합니다.
개별 변수로도 구현할 수 있지만 상태가 분산되면 관계 파악과 일관된 갱신이 어려워질 수 있습니다.
`const`는 객체 참조 재할당을 막지만 내부 속성 변경은 가능합니다.
`renderProjectUI()`는 `renderFilters()`와 `renderProjects()`를 호출합니다. 객체 변경만으로 DOM이 자동 갱신되지 않으므로 렌더 함수를 명시적으로 호출합니다. 테마와 폼은 독립 기능으로 기존 localStorage 및 isSending을 유지합니다.
<br>
7.2. Event → State → DOM
기능	Event	State	DOM 갱신
테마	버튼 클릭	light/dark	data-theme, 아이콘
API	최초 로드, 재시도	projectState, allProjects	필터 및 카드
언어 필터	버튼 클릭	selectedLanguage	aria-pressed, 카드
Contact	input, submit	유효성, isSending	오류, 버튼, 메시지
필터 클릭 → STATE 변경 → renderProjectUI → filter → DOM 갱신 순서입니다.
React의 상태 기반 UI와 연결되는 개념이지만 현재는 DOM을 직접 갱신합니다.
<br>
---
<br>
8. GitHub API 연동
```text
GET https://api.github.com/users/caterina1974/repos?sort=updated&per_page=100
```
`fetchProjects()`에서 로딩 상태를 표시하고 `await fetch()` → `response.ok` 검사 → `await response.json()` → 데이터 전처리 → STATE 갱신 → 렌더링 순서로 처리합니다. 실패 시 예외를 발생시키고 `catch`에서 오류 상태로 전환합니다.
포크 및 언어 미지정 저장소를 `filter()`로 제외하고 최근 업데이트 순으로 `sort()`한 후 `slice()`로 최대 6개를 선택합니다.
선택 언어에 따라 다시 필터링하고 `map()`으로 이름, 설명, 언어, 별 수, 링크가 포함된 카드 HTML을 생성하여 `join()` 후 DOM에 표시합니다.
외부 문자열은 `escapeHTML`로 처리합니다.
상태	화면
loading	프로젝트를 불러오는 중입니다...
success	프로젝트 수 및 카드
error	오류 안내 및 다시 시도하기
빈 목록	성공 응답이지만 표시할 프로젝트 없음
인증 없는 REST API는 일반적으로 IP당 시간당 60회 제한이 있습니다.
HTTP 오류는 fetch 자체가 반드시 예외를 발생시키지 않으므로 `response.ok`를 검사합니다. 403은 실제 제한 소진이 아닌 강제 예외로 모의 테스트했으며 공통 오류 UI를 사용합니다.
로딩과 빈 목록도 임시 코드로 재현한 뒤 복구했습니다.
<br>
---
<br>
9. Contact 폼
필드	검증 기준
이름	trim 후 필수값 검사
이메일	필수값 및 정규표현식 검사
메시지	trim 후 필수값 검사
`input`에서 오류를 갱신하고 `submit`에서 `preventDefault()`로 기본 제출을 방지합니다. 필드별 오류 및 `aria-invalid`를 갱신하며 유효하지 않으면 전송하지 않습니다.
유효한 데이터는 Formspree에 JSON POST로 전송합니다.
`isSending`으로 중복 제출을 방지하고 버튼을 비활성화합니다.
성공 시 감사 메시지 및 폼 초기화, 실패 시 안내 및 입력 유지, `finally`에서 버튼 복구를 수행합니다.
비밀 API 키는 브라우저 코드에 넣지 않습니다.
<br>
---
<br>
10. 선택 과제
선택 과제	구현 내용
언어별 필터	API 데이터에서 언어 버튼 생성, 이벤트 위임 및 filter
Hero 타이핑	Hero 등장 후 700ms 대기, 180ms 간격 출력
실제 이메일	Formspree 연동, 전송 및 수신 확인
시스템 다크 모드	저장된 light/dark 우선, 없으면 matchMedia로 초기 테마 결정
타이핑은 `prefers-reduced-motion`을 존중합니다.
시스템 테마는 초기화 시 감지하며 실시간 시스템 변경 추적은 구현 범위에 포함하지 않았습니다.
테마 클릭 시 `applyTheme()`으로 화면을 갱신하고 `localStorage`에 저장합니다.
<br>
---
<br>
11. 오류 해결
문제	해결
폴더 위치 혼동	css, js, images를 루트 기준으로 분리
스크롤 메뉴 배경 변화 부족	scrolled 클래스에 테마별 배경 추가
GitHub API 실패	공통 오류 UI, 재시도, 요청 차단 테스트
타이핑 효과 부족	Hero 관찰 후 지연 실행 및 간격 조정
Contact 안내 태그 누락	닫는 p 태그 복구
Git Author identity unknown	저장소별 사용자 이름 및 noreply 이메일 설정
src refspec main does not match any	첫 커밋 생성 후 push
브라우저 인증 문제	Git Credential Manager 기기 인증
스크린샷 개인정보 노출	공개용 복사본 이메일 가림
<br>
---
<br>
12. 배포 및 테스트
<br>
12.1. GitHub Pages 배포
`Settings → Pages → Deploy from a branch → main → /(root) → Save`
<br>
12.2. 최초 공개 배포 테스트 (2026-12-15)
번호	테스트	결과
1	첫 화면과 디자인	PASS
2	Hero 타이핑 효과	PASS
3	프로필 사진	PASS
4	메뉴 및 부드러운 스크롤	PASS
5	스크롤 시 메뉴 배경색 변경	PASS
6	맨 위 이동 버튼	PASS
7	GitHub 프로젝트 목록	PASS
8	언어 필터	PASS
9	다크 모드 및 새로고침 유지	PASS
10	빈 입력 및 이메일 형식 검사	PASS
11	실제 이메일 전송 및 수신	PASS
12	모바일 및 햄버거 메뉴	PASS
12/12 통과 — 사용자 수동 테스트 기록입니다. 로컬에서는 로딩, 오류, 빈 목록, 403 모의 테스트 및 시스템 테마 초기 감지도 실습했습니다. Chrome 버전은 별도 기록하지 않았습니다.
<br>
12.3. 사전평가 보완 후 회귀 테스트 (2026-12-15)
1차 사전평가: 87% (13/15). #9 이벤트 처리와 #14 STATE 중앙화를 보완하고 나머지 13개 평가 기준의 설명도 보강했습니다.
번호	테스트	결과
1	첫 화면 및 디자인	PASS
2	Hero 타이핑 효과	PASS
3	프로필 이미지	PASS
4	GitHub API 프로젝트 목록	PASS
5	Python 필터	PASS
6	HTML 필터	PASS
7	전체 필터	PASS
8	필터 반복 클릭	PASS
9	다크 모드 및 새로고침 유지	PASS
10	메뉴 및 부드러운 스크롤	PASS
11	스크롤 시 메뉴 배경 변경	PASS
12	맨 위 이동 버튼	PASS
13	Contact 필수 입력 검사	PASS
14	이메일 형식 검사	PASS
15	실제 이메일 전송 및 수신	PASS
16	모바일 햄버거 메뉴	PASS
17	Console JavaScript 오류 확인	PASS
18	API 요청 차단 및 오류 메시지	PASS
19	다시 시도하기 버튼 표시	PASS
20	차단 해제 후 오류 메시지 제거	PASS
21	재시도 버튼 숨김	PASS
22	프로젝트 카드 복구	PASS
23	언어 필터 복구	PASS
24	복구 후 Python 필터	PASS
25	복구 후 HTML 필터	PASS
26	복구 후 전체 필터	PASS
26/26 기록 항목 통과 — 사용자 수동 테스트 기준이며 자동화 테스트 결과가 아닙니다. 기존 기능 17개와 API 오류 표시·재시도 버튼·복구 관련 9개 세부 항목입니다. Chrome Request conditions에서 GitHub API 요청을 차단하고 해제한 뒤 새로고침 없이 재시도하여 복구를 확인했습니다.
<br>
---
<br>
13. 실행 화면 및 증빙
<br>
데스크톱
![데스크톱](screenshots/18_Chrome_최종실행화면.png)
<br>
모바일
<p align="center">
  <img src="screenshots/19_Chrome_모바일_최종화면.png" alt="모바일 실행 화면" width="340">
</p>
<br>
다크 모드
![다크 모드](screenshots/04_다크모드_실행화면.png)
<br>
배포 웹사이트
![배포 웹사이트](screenshots/21_배포된_웹사이트_실행화면.png)
<details>
<summary>전체 증빙 파일 22개 보기</summary>
번호	증빙 파일
1	01_프로젝트_파일구조
2	02_웹사이트_첫실행
3	03_프로필_자기소개
4	04_다크모드_실행화면
5	05_모바일_햄버거메뉴
6	06_GitHub_API_프로젝트목록
7	07_GitHub_API_오류처리
8	08_프로젝트_전체목록
9	09_프로젝트_Python필터
10	10_프로젝트_HTML필터
11	11_시스템_다크모드_자동감지
12	12_시스템_라이트모드_자동감지
13	13_GitHub_API_로딩상태
14	14_GitHub_API_403오류_모의테스트
15	15_Contact_이메일전송성공
16	16_Formspree_메시지수신내역
17	17_실제_이메일수신확인
18	18_Chrome_최종실행화면
19	19_Chrome_모바일_최종화면
20	20_GitHub_Pages_배포성공
21	21_배포된_웹사이트_실행화면
22	GitHub_API_빈목록_테스트
</details>
<br>
---
<br>
14. 평가 기준별 구현 근거
1. 반응형 웹
viewport, 768px·1024px 분기점, 모바일 기본 레이아웃
<br>
2. 테마 유지
localStorage의 유효한 선택값 우선, 없으면 시스템 테마, applyTheme
<br>
3. 메뉴 및 애니메이션
data-reveal, threshold 0.2, 헤더 60px, 상단 버튼 300px
<br>
4. API 상태
loading → success/error, 성공 데이터가 비면 빈 목록
<br>
5. 폼 검증
trim, 이메일 정규식, 필드별 오류, aria-invalid
<br>
6. 파일 분리
구조·표현·동작 분리, 이미지와 증빙 별도 관리
<br>
7. 시맨틱 태그
외형이 아닌 콘텐츠 의미와 역할에 따라 선택
<br>
8. CSS 변수
공통 색상·글꼴 재사용, 테마별 재정의
<br>
9. 이벤트 등록
인라인 onclick 회피, 다중 리스너, 실제 필터 이벤트 위임 (6.1절)
<br>
10. 이벤트 흐름
클릭 → STATE 변경 → renderProjectUI → DOM 갱신 (7.2절)
<br>
11. 비동기 처리
fetch → response.ok → JSON → 전처리 → STATE → 렌더, catch 오류 처리
<br>
12. 배열 메서드
filter로 데이터 선택, map으로 카드 변환, join 후 innerHTML
<br>
13. Flexbox / Grid
한 축 정렬과 행·열 카드 배치의 차이
<br>
14. STATE 중앙화
관련 상태를 한 객체로 관리하고 명시적으로 재렌더링 (7.1절)
<br>
15. 모바일 퍼스트
작은 화면부터 점진 확장, 불필요한 레이아웃 재정의 감소
<br>
---
<br>
15. 학습 성과 및 개선 방향
HTML의 의미 구조, CSS의 레이아웃, JavaScript의 이벤트와 상태를 분리하여 웹사이트를 구현했습니다.
API 응답에 따라 UI를 변경하고 오류를 복구하는 과정과 GitHub Pages 공개 배포를 경험했습니다.
향후 개선 방향은 자동화 테스트, 접근성 검사, API 캐싱, 공개 폼 스팸 방지 및 서버 측 검증입니다.
---
웹사이트 바로가기 · 소스 코드