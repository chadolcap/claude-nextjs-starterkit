# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소에서 작업할 때 참조하는 안내 문서입니다.

## 프로젝트 규칙

- **응답 언어**: 한국어
- **코드 주석**: 한국어
- **커밋 메시지**: 한국어
- **변수명/함수명**: 영어 (코드 표준 준수)
- **새 컴포넌트**: `components/ui/` 디렉토리에 추가
- **shadcn/ui 추가**: `npx shadcn@latest add [컴포넌트명]`

## 기술 스택

| 라이브러리 | 버전 | 용도 |
|-----------|------|------|
| Next.js | 16.2.4 | 프레임워크 |
| React | 19.2.4 | UI 라이브러리 |
| TailwindCSS | 4.0 | 스타일링 (CSS-first) |
| TypeScript | 5.x | 타입 안정성 |
| shadcn/ui | 4.6 | UI 컴포넌트 (base-nova 스타일) |
| @base-ui/react | 1.4.1 | 컴포넌트 기초 |
| next-themes | 0.4.6 | 다크모드 관리 |
| lucide-react | 1.14.0 | 아이콘 |
| sonner | 2.0.7 | 토스트 알림 |

## 빠른 명령어

```bash
npm run dev      # 개발 서버 실행 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 실행
npm start        # 프로덕션 서버 실행
```

## 핵심 개념

### 1. 경로 별칭 (`tsconfig.json`)

```typescript
// ✓ 정확한 사용 방법
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// 프리픽스: @/ → 프로젝트 루트
```

### 2. TailwindCSS v4 (CSS-first 방식)

**주의**: `tailwind.config.js` 파일이 없습니다. 모든 설정은 `app/globals.css`에서 관리됩니다.

- `@theme inline {}`: Tailwind 유틸리티 클래스와 CSS 변수 매핑
- `:root {}`: 라이트 모드 색상값 (OKLCH 색상공간 사용)
- `.dark {}`: 다크 모드 색상값

색상 수정 예시:
```css
/* app/globals.css */
:root {
  --primary: oklch(0.205 0 0);  /* 라이트 모드: 어두운 파란색 */
}

.dark {
  --primary: oklch(0.922 0 0);  /* 다크 모드: 밝은 색상 */
}
```

### 3. Provider 구조 (`app/layout.tsx`)

```
<html>
  <ThemeProvider (next-themes)
    └── <TooltipProvider (@base-ui/react)
      └── {children}
```

다크모드는 `class` 방식으로 동작합니다 (`.dark` 클래스 토글).

### 4. 유틸리티 함수

**`cn()` - 클래스 병합** (`@/lib/utils.ts`)
```typescript
import { cn } from "@/lib/utils"

export function Button({ className, ...props }) {
  return <button className={cn("px-4 py-2", className)} />
}
```

### 5. 디렉토리 구조

```
app/
  ├── layout.tsx          # 루트 레이아웃 (Provider)
  ├── page.tsx            # 홈 페이지
  ├── globals.css         # Tailwind + 테마 변수
  └── dashboard/
      ├── layout.tsx      # 대시보드 전용 레이아웃 (사이드바 포함)
      └── page.tsx

components/
  ├── ui/                 # shadcn/ui 컴포넌트
  │   ├── button.tsx
  │   ├── card.tsx
  │   └── ...
  ├── layout/             # 레이아웃 컴포넌트
  │   ├── header.tsx
  │   ├── sidebar.tsx
  │   └── footer.tsx
  ├── theme-provider.tsx  # ThemeProvider 래퍼
  └── theme-toggle.tsx    # 다크모드 토글

lib/
  └── utils.ts            # cn() 유틸리티
```

## 개발 가이드

### 1. 새 컴포넌트 추가

```bash
# shadcn/ui에서 제공하는 컴포넌트
npx shadcn@latest add button

# 그 후 components/ui/button.tsx가 자동 생성됨
```

### 2. 다크모드 구현

```typescript
import { useTheme } from "next-themes"

export function MyComponent() {
  const { theme, setTheme } = useTheme()
  
  return <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
    토글
  </button>
}
```

### 3. 토스트 알림 (Sonner)

```typescript
import { toast } from "sonner"

// 사용 예시
toast.success("성공했습니다!")
toast.error("오류 발생!")
toast("알림 메시지")
```

### 4. 색상 시스템 이해

OKLCH 색상공간 문법: `oklch(명도 채도 색상각)`

예시:
- `oklch(1 0 0)` → 흰색 (명도 100%, 채도 0)
- `oklch(0.145 0 0)` → 거의 검은색 (명도 14.5%)
- `oklch(0.577 0.245 27.325)` → 빨간색 (명도 57.7%, 채도 0.245, 색상각 27.325°)

다크모드에서 채도가 높은 색상이 필요할 때만 OKLCH 전체 값 사용:
```css
.dark {
  --sidebar-primary: oklch(0.488 0.243 264.376); /* 살짝 포화된 파란색 */
}
```

## 중요 주의사항

### Next.js 16 브레이킹 체인지

이 프로젝트는 **Next.js 16.2.4**를 사용하며, 기존 학습 데이터와 다를 수 있습니다.

새로운 API나 패턴을 적용하기 전:
1. `node_modules/next/dist/docs/` 경로의 관련 가이드 확인
2. deprecation 경고 주의 깊게 확인
3. RSC (React Server Components) 기본 패턴 확인

### shadcn/ui base-nova 스타일

- `base-nova` 스타일은 기존 `new-york`이나 `default`와 다릅니다.
- 내부적으로 `@base-ui/react` 사용
- 스타일 추가 시 컴포넌트 문서 확인 필수

## 자주 묻는 작업

**Q: 새로운 섹션(페이지) 추가하는 방법?**  
A: `app/[섹션명]/` 디렉토리 생성 → `layout.tsx`, `page.tsx` 추가

**Q: 글로벌 스타일 변경 방법?**  
A: `app/globals.css`의 CSS 변수 수정 (Tailwind 유틸리티와 연결됨)

**Q: 컴포넌트에 스타일 추가하는 방법?**  
A: TailwindCSS 클래스 + `cn()` 유틸리티 조합
```typescript
import { cn } from "@/lib/utils"

className={cn("base-styles", condition && "extra-styles")}
```

**Q: RSC 컴포넌트 vs 클라이언트 컴포넌트?**  
A: `"use client"` 지시문 없으면 RSC (기본값). 상태 관리나 클라이언트 훅 필요 시만 `"use client"` 추가

## 참고자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [shadcn/ui 컴포넌트](https://ui.shadcn.com/)
- [TailwindCSS v4](https://tailwindcss.com/)
- [OKLCH 색상 계산](https://oklch.com/)
