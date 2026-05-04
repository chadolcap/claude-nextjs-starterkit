# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소에서 작업할 때 참조하는 안내 문서입니다.

## 에이전트 규칙

@AGENTS.md

## 프로젝트 규칙

- 응답 언어: 한국어
- 코드 주석: 한국어
- 커밋 메시지: 한국어
- 변수명/함수명: 영어 (코드 표준 준수)
- 새 컴포넌트 추가 시 `components/ui/` 디렉토리 사용
- shadcn/ui 컴포넌트는 `npx shadcn@latest add [컴포넌트명]` 으로 추가

## 주요 명령어

```bash
npm run dev      # 개발 서버 실행 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 실행
npm start        # 프로덕션 서버 실행 (build 후)
```

테스트 프레임워크는 현재 설정되어 있지 않습니다.

## 아키텍처 개요

### 핵심 기술 스택 특이사항

**TailwindCSS v4 (CSS-first 방식)**: `tailwind.config.js` 파일이 없습니다. 테마 변수는 `app/globals.css`의 `@theme inline` 블록에서 CSS 변수로 정의됩니다. 색상은 OKLCH 색상 공간을 사용하며, `:root`(라이트)와 `.dark`(다크) 블록으로 분리됩니다.

**shadcn/ui `base-nova` 스타일**: `components.json`에 `"style": "base-nova"`로 설정되어 있습니다. 기존의 `radix-ui` 대신 `@base-ui/react`를 내부적으로 사용합니다. 이 스타일은 기본 `new-york`이나 `default`와 다르게 동작할 수 있습니다.

**Next.js 16**: 기존 Next.js 학습 데이터와 다른 브레이킹 체인지가 포함되어 있습니다. 새 API나 패턴 적용 전 `node_modules/next/dist/docs/` 경로의 문서를 먼저 확인하세요.

### 전역 Provider 구조

루트 레이아웃(`app/layout.tsx`)에서 모든 페이지를 감싸는 Provider 계층:

```
ThemeProvider (next-themes, attribute="class", defaultTheme="system")
  └── TooltipProvider (@base-ui/react 기반)
       └── {children}
```

다크모드는 `class` 방식(`.dark` 클래스를 `<html>`에 적용)으로 동작합니다. `suppressHydrationWarning`이 `<html>`에 적용되어 있어 서버/클라이언트 hydration 불일치를 억제합니다.

### 경로 별칭

`tsconfig.json`에서 `@/`는 프로젝트 루트(`./`)를 가리킵니다:

- `@/components` → `components/`
- `@/lib/utils` → `lib/utils.ts` (`cn()` 유틸리티)
- `@/hooks` → `hooks/`
- `@/types` → `types/`

### 테마 커스터마이징

색상, 반경(radius) 등 디자인 토큰 변경은 `tailwind.config.js`가 아닌 `app/globals.css`에서 합니다:

- `@theme inline {}` 블록: Tailwind 유틸리티 클래스와 연결되는 CSS 변수 매핑
- `:root {}` / `.dark {}` 블록: 실제 색상값(OKLCH) 정의

### 레이아웃 패턴

- **전역 레이아웃**: `app/layout.tsx` — 폰트(Geist), Provider, 메타데이터 설정
- **섹션 레이아웃**: `app/dashboard/layout.tsx` — 사이드바/헤더를 포함한 대시보드 전용 레이아웃
- 새 섹션 추가 시 해당 디렉토리에 `layout.tsx`를 추가하는 패턴을 따릅니다.
