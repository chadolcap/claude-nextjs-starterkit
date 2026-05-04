# Next.js 스타터킷

빠른 웹 개발 시작을 위한 현대적인 스타터킷입니다.

## 기술 스택

- **[Next.js 16](https://nextjs.org)** — App Router 기반 풀스택 React 프레임워크
- **[TypeScript](https://www.typescriptlang.org)** — 정적 타입으로 안전한 개발 환경
- **[TailwindCSS v4](https://tailwindcss.com)** — config 파일 없는 CSS-first 유틸리티 프레임워크
- **[shadcn/ui](https://ui.shadcn.com)** — 재사용 가능한 접근성 기반 UI 컴포넌트
- **[lucide-react](https://lucide.dev)** — 일관성 있는 오픈소스 아이콘 라이브러리

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인합니다.

### 3. 빌드

```bash
npm run build
npm start
```

## 프로젝트 구조

```
├── app/
│   ├── layout.tsx          # 루트 레이아웃 (ThemeProvider 포함)
│   ├── page.tsx            # 랜딩 홈페이지
│   ├── globals.css         # 전역 스타일 (Tailwind v4 + shadcn 테마)
│   └── dashboard/
│       ├── layout.tsx      # 대시보드 레이아웃
│       └── page.tsx        # 대시보드 페이지
├── components/
│   ├── ui/                 # shadcn/ui 컴포넌트
│   ├── layout/
│   │   ├── header.tsx      # 상단 헤더
│   │   ├── sidebar.tsx     # 사이드바
│   │   └── footer.tsx      # 푸터
│   ├── theme-provider.tsx  # 테마 제공자
│   └── theme-toggle.tsx    # 다크/라이트 모드 토글
├── hooks/
│   └── use-mobile.ts       # 모바일 감지 훅
├── lib/
│   └── utils.ts            # 유틸리티 함수 (cn)
└── types/
    └── index.ts            # 공통 타입 정의
```

## 주요 기능

- **다크/라이트 모드** — `next-themes` 기반 시스템 테마 감지 및 수동 전환
- **반응형 레이아웃** — 모바일·태블릿·데스크탑 완벽 대응
- **접근성** — shadcn/ui의 WAI-ARIA 준수 컴포넌트
- **타입 안전성** — TypeScript strict 모드 활성화

## 컴포넌트 추가

shadcn/ui 컴포넌트를 추가하려면:

```bash
npx shadcn@latest add [컴포넌트명]
```

예시:

```bash
npx shadcn@latest add dialog
npx shadcn@latest add table
npx shadcn@latest add form
```

## 참고 문서

- [Next.js 공식 문서](https://nextjs.org/docs)
- [TailwindCSS v4 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com/docs)
- [lucide-react 아이콘](https://lucide.dev/icons)
