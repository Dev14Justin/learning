// app/dashboard/layout.tsx
import Sidebar from "../../components/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-[220px_1fr] gap-6">
      <aside>
        <Sidebar />
      </aside>
      <section>
        <div className="bg-white p-4 rounded-2xl shadow">{children}</div>
      </section>
    </div>
  );
}
