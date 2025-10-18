// app/courses/page.tsx
import CourseCard from "../../components/CourseCard";

async function getCourses() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/courses`, { cache: "no-store" });
  return res.json();
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div className="grid md:grid-cols-3 gap-4 mt-4">
      {courses.map((c: any) => (
        <CourseCard key={c.id} course={c} />
      ))}
    </div>
  );
}
