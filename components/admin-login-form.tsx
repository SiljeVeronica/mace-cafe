"use client"

import { useActionState, useState } from "react"
import { authenticateMenuEditor } from "@/app/admin/login/actions"

export function AdminLoginForm() {
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in")
  const [state, formAction, pending] = useActionState(authenticateMenuEditor, null)

  return (
    <form action={formAction} className="admin-auth-form">
      <input type="hidden" name="intent" value={mode} />
      {mode === "sign-up" && (
        <label className="admin-field">
          <span>Navn</span>
          <input name="name" type="text" autoComplete="name" maxLength={80} required />
        </label>
      )}
      <label className="admin-field">
        <span>E-post</span>
        <input name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>
      <label className="admin-field">
        <span>Passord</span>
        <input name="password" type="password" autoComplete={mode === "sign-up" ? "new-password" : "current-password"} minLength={8} maxLength={128} required />
      </label>
      {state?.error && <p className="admin-error" role="alert">{state.error}</p>}
      <button className="admin-primary-button" type="submit" disabled={pending}>
        {pending ? "Et øyeblikk …" : mode === "sign-up" ? "Opprett ansattkonto" : "Logg inn"}
      </button>
      <p className="admin-auth-toggle">
        {mode === "sign-up" ? "Har du allerede en konto?" : "Første gang her?"}{" "}
        <button type="button" onClick={() => setMode(mode === "sign-up" ? "sign-in" : "sign-up")}>
          {mode === "sign-up" ? "Logg inn" : "Opprett konto"}
        </button>
      </p>
    </form>
  )
}
