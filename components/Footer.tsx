// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t mt-12 bg-white">
      <div className="main-container py-8 text-sm text-gray-600">
        <div className="flex justify-between">
          <div>© {new Date().getFullYear()} IA Break — Plateforme d’apprentissage</div>
          <div>Made with ❤️ · Next.js 15</div>
        </div>
      </div>
    </footer>
  );
}
