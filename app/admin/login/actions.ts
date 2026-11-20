"use server"

import { getAuth } from "@/lib/auth/server"
import { isMenuEditorEmail } from "@/lib/auth/access"
import { redirect } from "next/navigation"

export type LoginState = { error?: string; verificationEmail?: string } | null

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
      if (error) {
        const errorCode = typeof error === "object" && error !== null && "code" in error
          ? (error as { code?: unknown }).code
          : undefined
        if (errorCode === "EMAIL_NOT_VERIFIED") return { verificationEmail: email }
        return { error: "Kunne ikke logge inn. Sjekk e-post og passord." }
      }
    }
  } catch {
    return { error: "Tjenesten er midlertidig utilgjengelig. Prøv igjen om litt." }
  }

  if (intent === "sign-up") return { verificationEmail: email }
  redirect("/admin")
}

export async function verifyMenuEditorEmail(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const otp = String(formData.get("otp") ?? "").trim()

  if (!isMenuEditorEmail(email) || !/^[0-9]{4,8}$/.test(otp)) {
    return { error: "Kontroller koden og prøv igjen." }
  }

  try {
    const authWithEmailOtp = getAuth() as ReturnType<typeof getAuth> & {
      emailOtp: { verifyEmail: (input: { email: string; otp: string }) => Promise<{ error?: unknown }> }
    }
    const { error } = await authWithEmailOtp.emailOtp.verifyEmail({ email, otp })
    if (error) return { error: "Koden er ugyldig eller utløpt. Prøv igjen." }
  } catch {
    return { error: "Kunne ikke bekrefte e-posten akkurat nå. Prøv igjen." }
  }

  redirect("/admin")
}
