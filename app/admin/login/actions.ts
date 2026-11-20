"use server"

import { getAuth } from "@/lib/auth/server"
import { isMenuEditorEmail } from "@/lib/auth/access"
import { redirect } from "next/navigation"

export type LoginState = { error: string } | null

export async function authenticateMenuEditor(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const intent = String(formData.get("intent") ?? "sign-in")
  if (!isMenuEditorEmail(email) || password.length < 8 || password.length > 128) {
    return { error: intent === "sign-up" ? "Kunne ikke opprette konto med denne informasjonen." : "Kunne ikke logge inn. Sjekk e-post og passord." }
  }

  try {
    if (intent === "sign-up") {
      const name = String(formData.get("name") ?? "").trim().slice(0, 80) || "Macé-ansatt"
      const { error } = await getAuth().signUp.email({ email, name, password })
      if (error) return { error: "Kunne ikke opprette konto. Prøv igjen eller logg inn." }
    } else {
      const { error } = await getAuth().signIn.email({ email, password })
      if (error) return { error: "Kunne ikke logge inn. Sjekk e-post og passord." }
    }
  } catch {
    return { error: "Tjenesten er midlertidig utilgjengelig. Prøv igjen om litt." }
  }

  redirect("/admin")
}
