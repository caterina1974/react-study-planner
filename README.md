
# 📚 My Study Planner — 나만의 학습 관리

React 기반의 SPA(Single Page Application) 학습 관리 웹사이트입니다.

사용자가 학습 계획을 등록하고, 학습 내용을 조회·수정·삭제하며, 진행 상태를 관리할 수 있도록 개발했습니다.

페이지 전환 애니메이션, 다크 모드, 실시간 데이터베이스 연동, 사용자별 데이터 접근 제한 및 CAPTCHA 보안 인증을 적용했습니다.

---

## 1. 프로젝트 기본 정보

| 항목 | 내용 |
|---|---|
| 프로젝트명 | My Study Planner |
| 개발자 | 신미진 카타리나 |
| 분야 | AI/SW 기초 |
| 구분 | 웹 기초와 프론트엔드 |
| 학습시간 | 80시간 |
| 필수/선택 | 선택 |
| 미션명 | 버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기 |
| 개발 환경 | Windows 11 |
| GitHub | https://github.com/caterina1974/react-study-planner |
| 배포 주소 | https://react-study-planner-mu.vercel.app/ |

### 서비스 바로가기

- [배포 웹사이트](https://react-study-planner-mu.vercel.app/)
- [GitHub 저장소](https://github.com/caterina1974/react-study-planner)

---

## 2. 프로젝트 개발 목적

기존 HTML 중심의 웹사이트에서 발전하여 React의 컴포넌트 기반 개발 방식과 SPA 구조를 이해하는 것을 목표로 하였습니다.

React Router를 이용한 화면 전환, Props를 이용한 컴포넌트 재사용, State를 이용한 사용자 인터페이스 관리, Custom Hook을 이용한 데이터 처리 로직 분리를 실습했습니다.

또한 Supabase를 이용하여 실제 원격 데이터베이스와 연동하고, Vercel에 배포하여 인터넷에서 접근할 수 있는 웹 애플리케이션을 구현했습니다.

---

## 3. 기술 스택

| 기술 | 버전 또는 종류 | 사용 목적 |
|---|---|---|
| React | 19.3.1 | 사용자 인터페이스 구현 |
| React DOM | 19.3.1 | React 화면 렌더링 |
| React Router DOM | 7.18.7 | SPA 라우팅 |
| Vite | 8.4.3 | 개발 서버 및 빌드 |
| JavaScript | ES6+ | 애플리케이션 로직 |
| CSS | CSS3 | 디자인 및 애니메이션 |
| Supabase JS | 2.120.0 | 데이터베이스 및 인증 |
| React Turnstile | 1.7.0 | CAPTCHA 위젯 |
| PostgreSQL | Supabase | 원격 데이터 저장 |
| Cloudflare Turnstile | CAPTCHA | 자동화된 인증 요청 방지 |
| ESLint | 프로젝트 설정 | 코드 품질 검사 |
| Git / GitHub | 버전 관리 | 소스 코드 관리 |
| Vercel | Hobby | 웹사이트 배포 |

### 개발 도구

- Node.js v26.15.0
- npm 11.21.3
- Git 2.56.1.windows.2
- Visual Studio Code

---

## 4. 주요 기능

- 학습 계획 등록
- 학습 목록 조회
- 학습 상세 정보 조회
- 학습 정보 수정
- 삭제 확인 및 학습 정보 삭제
- 예정 / 진행 중 / 완료 상태 관리
- 학습 상태별 필터링
- 전체 학습 현황 통계
- 입력값 유효성 검사
- 제출 중 중복 요청 방지
- 로딩 / 오류 / 빈 데이터 화면
- 페이지 전환 애니메이션
- 다크 모드 및 라이트 모드
- 반응형 웹 디자인
- 잘못된 주소에 대한 NotFound 화면
- 익명 사용자 인증
- CAPTCHA 보안 인증
- RLS 기반 사용자별 데이터 접근 제한

---

## 5. 프로젝트 화면

### 홈 화면

![홈 화면](docs/screenshots/03_홈화면.png)

### 학습 목록

![학습 목록](docs/screenshots/08_학습목록.png)

### 학습 상세 화면

![학습 상세](docs/screenshots/09_학습상세.png)

### 다크 모드

![다크 모드](docs/screenshots/21_다크모드.png)

### 실제 배포 웹사이트

![배포 웹사이트](docs/screenshots/24_배포웹사이트.png)

---

## 6. 프로젝트 구조

```text
react-study-planner/
├── docs/
│   └── screenshots/
├── src/
│   ├── components/
│   │   ├── AuthGate.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── StudyCard.jsx
│   │   ├── StudyList.jsx
│   │   ├── StudyForm.jsx
│   │   ├── StatCard.jsx
│   │   ├── Loading.jsx
│   │   ├── ErrorState.jsx
│   │   └── EmptyState.jsx
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── theme.js
│   ├── hooks/
│   │   ├── useItems.js
│   │   └── useItemDetail.js
│   ├── lib/
│   │   └── supabase.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ItemList.jsx
│   │   ├── ItemDetail.jsx
│   │   ├── ItemNew.jsx
│   │   ├── ItemEdit.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
└── README.md
```

### 폴더별 역할

| 폴더 | 역할 |
|---|---|
| components | 재사용 가능한 UI 컴포넌트 |
| pages | URL별 페이지 화면 |
| hooks | 데이터 조회 및 비동기 상태 관리 |
| context | 전역 테마 상태 관리 |
| lib | Supabase 연결 및 CRUD 처리 |
| docs/screenshots | 개발 과정과 테스트 증빙 |

화면, 데이터 처리, 전역 상태 관리의 책임을 분리하여 유지보수성을 높였습니다.

---

## 7. SPA 라우팅 설계

React Router를 이용하여 전체 페이지를 다시 불러오지 않고 화면을 전환하도록 구현했습니다.

| 경로 | 페이지 | 역할 |
|---|---|---|
| `/` | Home | 학습 현황 및 통계 |
| `/items` | ItemList | 학습 목록 |
| `/items/new` | ItemNew | 신규 학습 등록 |
| `/items/:id` | ItemDetail | 학습 상세 조회 |
| `/items/:id/edit` | ItemEdit | 학습 정보 수정 |
| `/about` | About | 프로젝트 소개 |
| `*` | NotFound | 존재하지 않는 경로 처리 |

총 7개의 라우트 패턴을 구현했습니다.

### 공통 레이아웃

Layout 컴포넌트에서 Header, Footer 및 Outlet을 사용하여 페이지마다 동일한 내비게이션 구조를 유지합니다.

### 동적 라우팅

`useParams()`를 사용하여 URL의 학습 ID를 가져오고 해당 ID에 맞는 데이터를 Supabase에서 조회합니다.

`useNavigate()`를 사용하여 등록, 수정, 삭제가 완료되면 적절한 페이지로 이동합니다.

### 페이지 전환

CSS 애니메이션을 적용하여 페이지가 부드럽게 나타나도록 구현했습니다.

사용자의 모션 감소 설정도 고려했습니다.

![라우팅](docs/screenshots/04_라우팅.png)

![NotFound](docs/screenshots/05_NotFound.png)

---

## 8. 재사용 컴포넌트 및 Props

공통 UI를 컴포넌트로 분리하여 중복 코드를 줄였습니다.

| 컴포넌트 | 주요 Props | 역할 |
|---|---|---|
| Button | children, variant, onClick, disabled, loading, to | 공통 버튼 |
| Input | label, value, onChange, error, required, options | 공통 입력 요소 |
| Header | siteName | 상단 메뉴 |
| Footer | siteName, developer, githubUrl | 하단 정보 |
| Layout | siteName, developer, githubUrl | 공통 페이지 구조 |
| StudyCard | item | 학습 카드 |
| StudyList | items | 학습 목록 |
| StudyForm | initialValues, onSubmit, submitLabel, cancelTo | 등록 및 수정 폼 |
| StatCard | label, value, unit, description | 통계 카드 |
| Loading | message, description | 로딩 화면 |
| ErrorState | title, message, onRetry | 오류 및 재시도 화면 |
| EmptyState | title, message, actionLabel, actionTo | 빈 데이터 화면 |

총 12개의 Props 기반 재사용 컴포넌트를 구성하여 최소 8개 이상의 요구사항을 충족하도록 설계했습니다.

AuthGate 컴포넌트는 추가로 사용자 인증 진입 화면을 담당합니다.

![재사용 컴포넌트](docs/screenshots/06_재사용컴포넌트.png)

---

## 9. Supabase 데이터베이스 설계

실제 원격 PostgreSQL 데이터베이스를 사용합니다.

### 테이블명

`public.study_items`

| 컬럼 | 데이터 타입 | 역할 |
|---|---|---|
| id | UUID | 학습 정보 고유 식별자 |
| user_id | UUID | 사용자 식별자 |
| title | TEXT | 학습 제목 |
| description | TEXT | 학습 내용 |
| status | TEXT | 학습 진행 상태 |
| created_at | TIMESTAMPTZ | 등록 시간 |
| updated_at | TIMESTAMPTZ | 수정 시간 |

### 데이터 제약조건

- id는 기본키이며 UUID를 자동 생성합니다.
- user_id는 인증 사용자와 연결됩니다.
- title과 description은 빈 문자열을 허용하지 않습니다.
- status는 예정, 진행 중, 완료 중 하나입니다.
- 등록 및 수정 시간을 관리합니다.
- user_id 인덱스를 이용하여 사용자별 조회를 지원합니다.

![Supabase 테이블](docs/screenshots/07_Supabase_테이블.png)

---

## 10. 실제 원격 CRUD 구현

CRUD는 데이터를 생성(Create), 조회(Read), 수정(Update), 삭제(Delete)하는 기본 기능입니다.

| 구분 | 함수 | Supabase 메서드 |
|---|---|---|
| Create | createItem | insert |
| Read | getItems | select |
| Read | getItem | select, eq |
| Update | updateItem | update, eq |
| Delete | deleteItem | delete, eq |

### Create

사용자가 학습 제목, 내용, 상태를 입력하면 유효성 검사 후 Supabase에 저장합니다.

등록 성공 후 생성된 학습 정보의 상세 페이지로 이동합니다.

![등록 화면](docs/screenshots/10_학습등록.png)

![등록 성공](docs/screenshots/13_등록성공.png)

### Read

Supabase에서 학습 목록을 조회하며, 상세 페이지에서는 URL의 ID에 해당하는 데이터를 조회합니다.

### Update

기존 학습 정보를 입력 폼의 초기값으로 사용합니다.

수정 완료 후 상세 페이지로 이동하여 변경된 데이터를 확인합니다.

![수정 화면](docs/screenshots/14_학습수정.png)

### Delete

삭제 버튼을 클릭하면 삭제 확인 영역을 표시합니다.

사용자가 취소하면 기존 데이터를 유지하며, 삭제 확인 버튼을 클릭하면 Supabase에서 해당 데이터를 삭제하고 목록 페이지로 이동합니다.

![삭제 화면](docs/screenshots/15_학습삭제.png)

### 데이터 영속성

데이터를 브라우저의 임시 배열에만 저장하지 않고 Supabase에 저장합니다.

동일한 인증 세션에서 새로고침하더라도 저장된 학습 정보를 다시 조회할 수 있습니다.

---

## 11. Controlled Component 및 유효성 검사

React의 useState를 사용하여 입력값을 상태로 관리합니다.

입력 요소의 value와 onChange를 연결하는 Controlled Component 방식을 적용했습니다.

### 검사 항목

- 제목 필수 입력
- 학습 내용 필수 입력
- 공백만 입력한 값 거부
- 유효한 학습 상태 선택
- 잘못된 입력 항목별 오류 메시지 표시

유효성 검사에 실패하면 서버에 등록 요청을 보내지 않습니다.

### 제출 상태 관리

- 요청 진행 중 제출 버튼 비활성화
- 입력 요소 비활성화
- 제출 중 안내 문구 표시
- 중복 제출 방지
- 서버 요청 실패 시 오류 메시지 표시
- 요청 종료 후 제출 상태 복구

![유효성 검사](docs/screenshots/11_유효성검증.png)

![제출 중 상태](docs/screenshots/12_제출중상태.png)

---

## 12. 비동기 상태 관리

서버 요청의 진행 상황에 따라 화면을 구분했습니다.

| 상태 | 화면 처리 |
|---|---|
| Loading | 데이터 조회 중 안내 |
| Error | 오류 메시지 및 재시도 버튼 |
| Empty | 등록된 데이터가 없다는 안내 |
| Success | 정상 데이터 렌더링 |

### 로딩 상태

![로딩 상태](docs/screenshots/16_로딩상태.png)

### 오류 상태

![오류 상태](docs/screenshots/17_에러상태.png)

### 빈 데이터 상태

![빈 데이터](docs/screenshots/18_빈데이터상태.png)

Chrome 개발자 도구의 네트워크 속도 제한 및 오프라인 기능을 이용하여 비동기 상태를 테스트했습니다.

---

## 13. Custom Hook

### useItems

학습 목록 조회와 관련된 상태 및 로직을 관리합니다.

- items
- loading
- error
- refetch

### useItemDetail

학습 ID를 기준으로 상세 데이터를 조회합니다.

- 상세 데이터 관리
- 로딩 상태 관리
- 오류 상태 관리
- 잘못된 ID 처리
- 데이터 재조회

Custom Hook을 사용하여 페이지 컴포넌트에서 데이터 처리 로직을 분리했습니다.

비동기 요청 이후 컴포넌트가 사라진 경우 불필요한 상태 변경을 방지하도록 처리했습니다.

![커스텀 훅](docs/screenshots/20_커스텀훅.png)

---

## 14. 이벤트 → 상태 → 화면 렌더링

React의 핵심 동작 방식인 사용자 이벤트, 상태 변경, 화면 재렌더링을 적용했습니다.

| 사용자 이벤트 | 상태 변경 | 화면 변화 |
|---|---|---|
| 제목 입력 | 입력값 상태 변경 | 입력 내용 표시 |
| 상태 필터 선택 | filter 변경 | 해당 상태의 학습만 표시 |
| 등록 버튼 클릭 | submitting 변경 | 제출 중 안내 및 버튼 비활성화 |
| 삭제 버튼 클릭 | showConfirm 변경 | 삭제 확인 영역 표시 |
| 다크 모드 클릭 | theme 변경 | 전체 화면 색상 변경 |
| 재시도 버튼 클릭 | 요청 상태 변경 | 로딩 후 데이터 재조회 |

최소 3개 이상의 이벤트 기반 상태 변경 요구사항을 충족하도록 구현했습니다.

![상태 필터링](docs/screenshots/19_상태필터링.png)

---

## 15. 선택 기능 및 추가 구현

### Context API

ThemeContext를 사용하여 다크 모드 상태를 전역에서 관리합니다.

여러 컴포넌트에서 동일한 테마 상태를 사용할 수 있으며, localStorage를 이용하여 테마 설정을 유지합니다.

### useMemo

학습 목록의 상태별 필터링 결과를 useMemo로 관리합니다.

학습 목록 또는 필터 조건이 변경될 때 필터링 결과를 다시 계산하도록 구성했습니다.

이는 불필요한 재계산을 줄이기 위한 최적화이며, 별도의 정량적 성능 벤치마크는 수행하지 않았습니다.

![성능 최적화](docs/screenshots/22_성능최적화.png)

### 반응형 디자인

CSS 미디어 쿼리를 이용하여 화면 크기에 따라 메뉴, 카드 및 입력 폼의 배치를 조정합니다.

### 접근성

- 입력 요소와 label 연결
- 오류 상태 안내
- aria-invalid 및 aria-describedby 활용
- 다크 모드 버튼 상태 표시
- 모션 감소 설정 고려

---

## 16. 사용자 인증 및 보안

### 익명 사용자 인증

Supabase Anonymous Sign-In을 사용합니다.

별도의 이메일이나 비밀번호 회원가입 없이 학습 관리 서비스를 이용할 수 있습니다.

익명 인증 사용자도 고유한 사용자 ID를 부여받습니다.

### Row Level Security

Supabase의 RLS 정책을 이용하여 사용자가 자신의 데이터에만 접근하도록 구성했습니다.

| 정책 | 대상 | 접근 조건 |
|---|---|---|
| SELECT | authenticated | 본인 데이터 조회 |
| INSERT | authenticated | 본인 데이터 등록 |
| UPDATE | authenticated | 본인 데이터 수정 |
| DELETE | authenticated | 본인 데이터 삭제 |

정책의 기본 접근 조건은 다음과 같습니다.

```sql
(select auth.uid()) = user_id
```

인증되지 않은 anon 역할의 직접적인 테이블 접근을 제한하고, 인증된 사용자에게 필요한 CRUD 권한을 부여했습니다.

![RLS 정책](docs/screenshots/07-1_Supabase_RLS보안정책.png)

![API 권한 검증](docs/screenshots/07-2_Supabase_API권한검증.png)

### 사용자별 데이터 분리 테스트

일반 브라우저와 시크릿 브라우저를 이용하여 서로 다른 인증 세션을 생성했습니다.

다른 사용자의 학습 목록과 상세 정보에 접근할 수 없는 것을 확인했습니다.

다른 사용자의 수정 및 삭제 요청 차단에 대한 별도의 직접 API 테스트는 추가 검증 항목입니다.

![사용자 접근 제한](docs/screenshots/18-1_RLS_사용자접근제한.png)

### Cloudflare Turnstile CAPTCHA

자동화된 인증 요청과 봇의 악용을 줄이기 위해 CAPTCHA를 적용했습니다.

- Cloudflare Turnstile 위젯 연동
- Supabase CAPTCHA 보호 활성화
- 인증 토큰을 익명 로그인 요청에 전달
- 인증 성공 후 서비스 이용
- 인증 실패 시 오류 메시지 표시
- localhost 및 Vercel 배포 도메인 등록

CAPTCHA Secret Key는 Supabase 서버 설정에서 관리하며 프론트엔드 코드에 포함하지 않습니다.

로컬 및 배포 환경의 인증 동작을 확인했습니다.

Cloudflare 대시보드의 서버 측 검증 경고 해소 여부는 추가 확인이 필요합니다.

![CAPTCHA 보안 인증](docs/screenshots/22-1_CAPTCHA_보안인증.png)

### 환경변수 관리

실제 환경변수는 `.env` 파일에 저장합니다.

`.gitignore`를 이용하여 GitHub에 업로드되지 않도록 설정했습니다.

`.env.example`에는 환경변수 이름과 예시 값만 제공합니다.

VITE_ 접두사가 붙은 환경변수는 브라우저에서 접근할 수 있으므로 공개 가능한 Publishable Key 및 Site Key만 사용합니다.

Service Role Key와 CAPTCHA Secret Key는 프론트엔드 환경변수에 저장하지 않습니다.

---

## 17. 로컬 설치 및 실행 방법

### 사전 준비

- Node.js 및 npm
- Git
- Supabase 프로젝트
- Cloudflare Turnstile 위젯

### 저장소 복제

```bash
git clone https://github.com/caterina1974/react-study-planner.git
cd react-study-planner
```

### 패키지 설치

```bash
npm install
```

### 환경변수 설정

Windows PowerShell에서 다음 명령어를 실행합니다.

```powershell
Copy-Item .env.example .env
```

생성된 `.env` 파일을 열고 실제 Supabase URL, Publishable Key 및 Cloudflare Turnstile Site Key를 입력합니다.

환경변수 이름은 저장소의 `.env.example`을 기준으로 설정합니다.

### Supabase 설정

1. Supabase 프로젝트를 생성합니다.
2. study_items 테이블을 구성합니다.
3. 사용자 ID 및 데이터 제약조건을 설정합니다.
4. RLS를 활성화합니다.
5. 인증 사용자에 대한 CRUD 권한과 본인 데이터 접근 정책을 설정합니다.
6. Anonymous Sign-In을 활성화합니다.
7. CAPTCHA Provider를 Cloudflare Turnstile로 설정합니다.
8. Cloudflare에서 발급받은 Secret Key를 Supabase에 등록합니다.

### Cloudflare 설정

1. Turnstile 위젯을 생성합니다.
2. Widget Mode를 Managed로 설정합니다.
3. 로컬 테스트를 위해 localhost를 등록합니다.
4. 실제 배포 도메인을 등록합니다.
5. Site Key를 프론트엔드 환경변수에 설정합니다.

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 다음 주소에 접속합니다.

http://localhost:5173/

### 코드 검사

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### 빌드 결과 미리보기

```bash
npm run preview
```

---

## 18. Vercel 배포

GitHub 저장소와 Vercel을 연결하여 웹사이트를 배포했습니다.

| 설정 | 값 |
|---|---|
| Framework | Vite |
| Branch | main |
| Root Directory | ./ |
| Build Command | npm run build |
| Output Directory | dist |
| Plan | Hobby |

Vercel의 Environment Variables에 필요한 공개용 환경변수를 별도로 설정했습니다.

### SPA 새로고침 문제 해결

React Router의 상세 페이지에 직접 접속하거나 새로고침할 때 발생할 수 있는 서버 404 문제를 해결하기 위해 vercel.json을 설정했습니다.

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

서버에서 index.html을 제공한 뒤 React Router가 해당 경로를 처리하도록 구성했습니다.

### 배포 주소

https://react-study-planner-mu.vercel.app/

![배포 성공](docs/screenshots/23_배포성공.png)

![배포 웹사이트](docs/screenshots/24_배포웹사이트.png)

---

## 19. 테스트 결과

다음은 개발 과정에서 수행한 수동 기능 테스트 및 빌드 검사 결과입니다.

| 테스트 항목 | 결과 |
|---|---|
| React 개발 서버 실행 | PASS |
| SPA 메뉴 이동 | PASS |
| NotFound 화면 | PASS |
| 학습 등록 | PASS |
| 학습 목록 조회 | PASS |
| 학습 상세 조회 | PASS |
| 학습 수정 | PASS |
| 삭제 취소 | PASS |
| 학습 삭제 | PASS |
| 새로고침 후 데이터 유지 | PASS |
| 필수 입력 유효성 검사 | PASS |
| 제출 중 상태 표시 | PASS |
| 로딩 상태 표시 | PASS |
| 네트워크 오류 처리 | PASS |
| 빈 데이터 상태 | PASS |
| 학습 상태 필터링 | PASS |
| 다크 모드 | PASS |
| 사용자별 목록 및 상세 접근 제한 | PASS |
| 로컬 CAPTCHA 인증 | PASS |
| Vercel 배포 사이트 인증 | PASS |
| 배포 환경 CRUD | PASS |
| ESLint 검사 | PASS |
| Production Build | PASS |
| .env Git 제외 확인 | PASS |
| GitHub Push | PASS |

### 추가 검증 항목

- 다른 사용자의 데이터에 대한 직접 수정 및 삭제 요청 차단 테스트
- Cloudflare 서버 측 CAPTCHA 검증 경고 확인
- 자동화된 단위 테스트 및 통합 테스트 도입

현재 테스트 결과는 수동 기능 테스트 및 개발 도구 실행 결과를 기준으로 기록했습니다.

### 최종 로컬 빌드 결과

```text
vite v8.4.3 building client environment for production...
92 modules transformed.

dist/index.html                   0.61 kB
dist/assets/index-B3rnlIKp.css    12.32 kB
dist/assets/index-Ci2sMaf0.js    506.89 kB

built in 236ms
```

JavaScript 압축 전송 크기(gzip)는 147.45kB입니다.

500kB를 초과하는 번들 크기 경고가 발생했으나 빌드는 성공했습니다.

향후 코드 분할과 지연 로딩을 적용하여 초기 로딩 성능을 개선할 수 있습니다.

---

## 20. 오류 해결 과정

| 발생 문제 | 원인 | 해결 방법 |
|---|---|---|
| npm 실행 제한 | PowerShell 실행 정책 | CurrentUser 실행 정책 설정 |
| package.json ENOENT | 프로젝트 외부 폴더에서 명령 실행 | 프로젝트 폴더로 이동 |
| Supabase 데이터 접근 문제 | API 권한 및 인증 설정 | 권한과 RLS 정책 확인 |
| 삭제 확인 문제 | 브라우저 확인창 의존 | 화면 내부 삭제 확인 UI 구현 |
| CAPTCHA sitekey 오류 | 예시 키 사용 | 실제 Site Key 입력 및 서버 재시작 |
| CAPTCHA 110200 | 허용되지 않은 호스트 | 실제 Vercel 도메인 등록 |
| 잘못된 URL | 존재하지 않는 라우트 | NotFound 페이지 구성 |
| SPA 직접 접속 문제 대응 | 서버 경로와 클라이언트 라우팅 차이 | Vercel rewrite 설정 |

오류 메시지를 확인하고 원인을 분석한 뒤 설정 또는 코드를 수정하는 방식으로 문제를 해결했습니다.

---

## 21. Git 및 GitHub 관리

Git을 이용하여 프로젝트의 변경 이력을 관리했습니다.

### 주요 커밋

| 커밋 | 내용 |
|---|---|
| 53f40b3 | React Vite 프로젝트 초기 구성 |
| a534eac | SPA 라우팅 및 재사용 컴포넌트 구현 |
| fbbdfc7 | README 여백 및 가독성 개선 |
| 9b3e546 | Markdown 문단 및 가독성 개선 |
| 3cbd8f7 | 기존 React README 복원 |
| 930efd5 | Supabase CRUD 및 CAPTCHA 보안 인증 구현 |
| 567fe48 | Vercel 배포 및 테스트 증빙 추가 |

### 커밋 메시지 규칙

- Init: 프로젝트 초기 구성
- Feat: 기능 추가
- Fix: 오류 수정
- Docs: 문서 및 증빙 자료 변경

### 웹훅 연결

교육 플랫폼에서 제공한 GitHub 웹훅 설정을 적용했습니다.

Pushes 및 Issue comments 이벤트를 대상으로 연결을 구성했습니다.

웹훅 Secret 값은 문서 및 스크린샷에 공개하지 않습니다.

![GitHub 초기 등록](docs/screenshots/02-1_GitHub_초기등록.png)

![웹훅 연결](docs/screenshots/02-2_웹훅_연결완료.png)

![Git 커밋 이력](docs/screenshots/25_Git커밋이력.png)

---

## 22. 과제 요구사항 충족 현황

| 요구사항 | 구현 내용 | 상태 |
|---|---|---|
| React 18 이상 | React 19.3.1 | 완료 |
| SPA 5개 이상 라우트 | 7개 라우트 패턴 | 완료 |
| 목록 및 상세 페이지 | ItemList, ItemDetail | 완료 |
| NotFound | 잘못된 URL 처리 | 완료 |
| 공통 레이아웃 | Header, Footer, Layout | 완료 |
| 폴더 역할 분리 | pages, components, hooks, lib | 완료 |
| 재사용 컴포넌트 8개 이상 | Props 기반 12개 | 완료 |
| Controlled Component | StudyForm, Input | 완료 |
| 입력 유효성 검사 | 필수값 및 공백 검사 | 완료 |
| 제출 중 중복 요청 방지 | 버튼 및 입력 비활성화 | 완료 |
| 요청 실패 처리 | 오류 메시지 및 재시도 | 완료 |
| 실제 원격 CRUD | Supabase | 완료 |
| 상세 동적 라우팅 | useParams | 완료 |
| CRUD 이후 화면 갱신 | useNavigate 및 재조회 | 완료 |
| 로딩 / 오류 / 빈 데이터 | 공통 상태 컴포넌트 | 완료 |
| Custom Hook 1개 이상 | 2개 구현 | 완료 |
| 이벤트 기반 상태 변경 3개 이상 | 입력, 필터, 삭제, 테마 등 | 완료 |
| 공개 웹사이트 배포 | Vercel | 완료 |
| GitHub 저장소 | 공개 저장소 | 완료 |
| 환경변수 보안 | .gitignore, 배포 환경변수 | 완료 |
| Context API | 전역 테마 관리 | 추가 구현 |
| 메모이제이션 | useMemo | 추가 구현 |
| 사용자 인증 | Supabase Anonymous Auth | 추가 구현 |
| 데이터 접근 제한 | RLS | 추가 구현 |
| CAPTCHA | Cloudflare Turnstile | 추가 구현 |
| 반응형 디자인 | CSS 미디어 쿼리 | 추가 구현 |

위 표는 구현 내용을 기준으로 작성한 자체 점검표이며 공식 평가 결과는 아닙니다.

---

## 23. 개발 및 테스트 증빙 자료

모든 증빙 자료는 `docs/screenshots/` 폴더에 저장했습니다.

| 번호 | 증빙 자료 |
|---|---|
| 00 | [개발 환경](docs/screenshots/00_개발환경.png) |
| 01 | [React 초기 실행](docs/screenshots/01_React_초기실행.png) |
| 02 | [프로젝트 파일 구성](docs/screenshots/02_프로젝트_파일구성.png) |
| 02-1 | [GitHub 초기 등록](docs/screenshots/02-1_GitHub_초기등록.png) |
| 02-2 | [웹훅 연결](docs/screenshots/02-2_웹훅_연결완료.png) |
| 03 | [홈 화면](docs/screenshots/03_홈화면.png) |
| 04 | [라우팅](docs/screenshots/04_라우팅.png) |
| 05 | [NotFound](docs/screenshots/05_NotFound.png) |
| 06 | [재사용 컴포넌트](docs/screenshots/06_재사용컴포넌트.png) |
| 07 | [Supabase 테이블](docs/screenshots/07_Supabase_테이블.png) |
| 07-1 | [RLS 보안 정책](docs/screenshots/07-1_Supabase_RLS보안정책.png) |
| 07-2 | [API 권한 검증](docs/screenshots/07-2_Supabase_API권한검증.png) |
| 08 | [학습 목록](docs/screenshots/08_학습목록.png) |
| 09 | [학습 상세](docs/screenshots/09_학습상세.png) |
| 10 | [학습 등록](docs/screenshots/10_학습등록.png) |
| 11 | [유효성 검증](docs/screenshots/11_유효성검증.png) |
| 12 | [제출 중 상태](docs/screenshots/12_제출중상태.png) |
| 13 | [등록 성공](docs/screenshots/13_등록성공.png) |
| 14 | [학습 수정](docs/screenshots/14_학습수정.png) |
| 15 | [학습 삭제](docs/screenshots/15_학습삭제.png) |
| 16 | [로딩 상태](docs/screenshots/16_로딩상태.png) |
| 17 | [오류 상태](docs/screenshots/17_에러상태.png) |
| 18 | [빈 데이터 상태](docs/screenshots/18_빈데이터상태.png) |
| 18-1 | [RLS 사용자 접근 제한](docs/screenshots/18-1_RLS_사용자접근제한.png) |
| 19 | [상태 필터링](docs/screenshots/19_상태필터링.png) |
| 20 | [커스텀 훅](docs/screenshots/20_커스텀훅.png) |
| 21 | [다크 모드](docs/screenshots/21_다크모드.png) |
| 22 | [성능 최적화](docs/screenshots/22_성능최적화.png) |
| 22-1 | [CAPTCHA 보안 인증](docs/screenshots/22-1_CAPTCHA_보안인증.png) |
| 23 | [배포 성공](docs/screenshots/23_배포성공.png) |
| 24 | [배포 웹사이트](docs/screenshots/24_배포웹사이트.png) |
| 25 | [Git 커밋 이력](docs/screenshots/25_Git커밋이력.png) |

---

## 24. 프로젝트의 한계 및 향후 개선 방향

### 현재 한계

- 익명 인증 방식은 브라우저의 인증 세션에 의존합니다.
- 브라우저 저장 데이터를 삭제하거나 다른 기기를 사용하면 기존 사용자 데이터에 다시 접근하기 어려울 수 있습니다.
- 익명 인증은 정식 회원가입 및 계정 복구 기능을 제공하지 않습니다.
- 대량 데이터에 대한 페이지네이션이 구현되어 있지 않습니다.
- 자동화된 테스트 및 정량적 성능 측정이 추가로 필요합니다.
- 번들 크기 최적화가 필요합니다.

### 향후 개선 방향

- 이메일 및 소셜 로그인
- 사용자 계정 복구 기능
- 학습 일정 및 마감일 관리
- 검색 및 정렬 기능
- 학습 통계 시각화
- 페이지네이션
- 코드 분할 및 Lazy Loading
- 자동화된 단위 테스트 및 E2E 테스트
- 데이터 내보내기 및 백업 기능

---

## 25. 학습 성과 및 개발 소감

이번 프로젝트를 통해 React의 컴포넌트 기반 개발 방식과 SPA 구조를 이해할 수 있었습니다.

Props를 이용하여 컴포넌트를 재사용하고, State를 이용하여 사용자 이벤트에 따라 화면이 변경되는 원리를 실습했습니다.

React Router를 이용한 동적 라우팅, Controlled Component를 이용한 입력값 관리, Custom Hook을 이용한 데이터 처리 로직 분리 방법을 학습했습니다.

Supabase를 이용하여 실제 데이터베이스와 연결하고 CRUD 기능을 구현하면서 프론트엔드와 백엔드 서비스가 데이터를 주고받는 과정을 경험했습니다.

또한 RLS 정책과 CAPTCHA 인증을 적용하면서 사용자별 데이터 접근 제한과 웹 서비스 보안의 중요성을 이해하게 되었습니다.

GitHub를 이용한 버전 관리와 Vercel 배포를 통해 개발부터 실제 서비스 공개까지의 전체 개발 과정을 경험했습니다.

단순히 화면을 만드는 것을 넘어 데이터 관리, 오류 처리, 사용자 경험, 보안 및 배포를 함께 고려하는 웹 애플리케이션 개발 능력을 기르는 것이 이번 프로젝트의 가장 큰 학습 성과입니다.

---

## 26. 개발자

**신미진 카타리나**

- GitHub: https://github.com/caterina1974
- 프로젝트: My Study Planner
- 배포: https://react-study-planner-mu.vercel.app/

---

**My Study Planner — React SPA 학습 관리 웹사이트**
## RLS 사용자별 데이터 접근 제한 최종 검증

Supabase SQL Editor에서 다른 사용자의 인증 권한을 적용하여 데이터 접근 제한을 검증하였다.

| 테스트 항목 | 영향받은 데이터 수 | 결과 |
|---|---:|---|
| 다른 사용자의 데이터 조회 | 0 | PASS |
| 다른 사용자의 데이터 수정 | 0 | PASS |
| 다른 사용자의 데이터 삭제 | 0 | PASS |

- 테스트 결과: 3개 항목 모두 PASS
- 테스트 방법: authenticated 역할 및 다른 사용자의 JWT 정보 적용
- 데이터 보호: BEGIN 및 ROLLBACK을 활용한 트랜잭션 테스트
- 검증 결론: 테스트 대상 데이터에 대해 다른 사용자의 조회, 수정, 삭제가 모두 차단됨을 확인하였다.