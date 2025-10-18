// app/signup/page.tsx
import { revalidatePath } from "next/cache";
import { createUser } from "../../app/actions"; // server action

export default function SignupPage() {
  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold">Inscription</h1>
      <p className="text-gray-600 mt-2">Crée ton compte — pour la démo on enregistre côté serveur fictif.</p>

      {/* Formulaire qui appelle une Server Action */}
      <form action={createUser} className="mt-4 grid gap-3">
        <input name="name" placeholder="Nom" required className="p-2 border rounded" />
        <input name="email" type="email" placeholder="Email" required className="p-2 border rounded" />
        <input name="password" type="password" placeholder="Mot de passe" required className="p-2 border rounded" />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">S'inscrire</button>
      </form>
    </div>
  );
}
