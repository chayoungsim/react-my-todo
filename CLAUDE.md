# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm run dev       # 개발 서버 실행 (HMR 포함)
npm run build     # TypeScript 타입 체크 후 프로덕션 빌드
npm run lint      # ESLint 실행
npm run preview   # 프로덕션 빌드 미리보기
```

테스트 러너는 아직 설정되어 있지 않다.

## 프로젝트 구조

```
src/
  main.tsx   # React 앱 진입점 (StrictMode로 App 렌더링)
  App.tsx    # 루트 컴포넌트
  App.css    # App 컴포넌트 스타일
  index.css  # 전역 스타일
  assets/    # 이미지, SVG 등 정적 파일
  api/       
  components/
  hooks/
  pages/
  store/
  types/
```

현재는 Vite + React 19 + TypeScript 스타터 템플릿 상태이며, 실제 Todo 기능은 아직 구현되지 않았다.

## 기술 스택

- **React 19** + **TypeScript 6** (target: ES2023)
- **Vite 8** (빌드 도구, `@vitejs/plugin-react` 사용 — Oxc 기반)
- ESLint 10 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## TypeScript 설정 특이사항
`tsconfig.app.json`에서 `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`가 활성화되어 있다. 
사용하지 않는 변수나 매개변수를 남기면 빌드가 실패한다.

## 향후 개발 방향

이 프로젝트는 Todo 앱으로 개발 예정이다. 추가할 기술 스택(전역 CLAUDE.md 기준):
- Framework :	React + Vite
- Language : TypeScript
- Styling	: SCSS 또는 Tailwind
- Routing	: React Router
- Server State :	React Query
- Client State :	Zustand
- API :	Axios
- Form	: React Hook Form + Zod (폼 및 유효성 검사)
- Animation :	GSAP / Framer Motion
- Build	: Vite
- Deploy	: Vercel
