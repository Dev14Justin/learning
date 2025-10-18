// app/courses/layout.tsx
export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-6">
      <header>
        <h1 className="text-3xl font-bold">Catalogue des formations</h1>
        <p className="text-gray-600">Choisis ta prochaine formation et commence à apprendre.</p>
      </header>
      {children}
    </div>
  );
}
