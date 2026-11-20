"use client"

import { useActionState, useState } from "react"
import { authenticateMenuEditor, verifyMenuEditorEmail } from "@/app/admin/login/actions"

export function AdminLoginForm() {
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in")
  const [state, formAction, pending] = useActionState(authenticateMenuEditor, null)
  const [verificationState, verificationAction, verificationPending] = useActionState(verifyMenuEditorEmail, null)

  if (state?.verificationEmail) {
    return (
      <div className="admin-auth-form">
        <p className="admin-verification-note" role="status">En bekreftelseskode er sendt til <strong>{state.verificationEmail}</strong>. Skriv inn koden for å aktivere ansattkontoen.</p>
        <form action={verificationAction} className="admin-auth-form">
          <input type="hidden" name="email" value={state.verificationEmail} />
          <label className="admin-field">
            <span>Bekreftelseskode</span>
            <input name="otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{4,8}" minLength={4} maxLength={8} required />
          </label>
          {verificationState?.error && <p className="admin-error" role="alert">{verificationState.error}</p>}
          <button className="admin-primary-button" type="submit" disabled={verificationPending}>
            {verificationPending ? "Kontrollerer …" : "Bekreft e-post"}
          </button>
        </form>
        <a className="admin-back-link" href="/admin/login">Tilbake til innlogging</a>
        <p className="admin-verification-hint">Hvis koden er utløpt, kan du logge inn igjen for å få tilsendt en ny.</p>
      </div>
    )
  }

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
