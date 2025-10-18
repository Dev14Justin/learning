mon-plateforme/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ loading.tsx
│  ├─ about/page.tsx
│  ├─ courses/layout.tsx
│  ├─ courses/page.tsx
│  ├─ courses/[slug]/page.tsx
│  ├─ signup/page.tsx
│  ├─ login/page.tsx
│  ├─ dashboard/layout.tsx
│  ├─ dashboard/page.tsx
│  ├─ dashboard/profile/page.tsx
│  ├─ dashboard/create/page.tsx
│  └─ actions.ts      // Server Actions réutilisables
├─ app/api/courses/route.ts
├─ app/api/auth/login/route.ts
├─ app/api/auth/logout/route.ts
├─ middleware.ts
├─ components/
│  ├─ Navbar.tsx
│  ├─ Footer.tsx
│  ├─ CourseCard.tsx
│  ├─ Sidebar.tsx
│  ├─ ClientOnly.tsx
├─ public/
│  └─ logo.png
├─ styles/
│  └─ globals.css
├─ package.json
├─ tsconfig.json
└─ next.config.js
