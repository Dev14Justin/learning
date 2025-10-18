// app/actions.ts
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const USERS: any[] = [];

export async function createUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  // Très simple : on sauve en mémoire
  USERS.push({ id: Date.now(), name, email });
  // simuler création et redirection
  // set cookie pour simuler login
  const cookieStore = cookies();
  // Note: cookies() retourne readonly, on ne peut pas set ici – pour la démo on redirige vers /login
  return redirect("/login?created=1");
}
