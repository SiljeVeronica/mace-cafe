import Link from "next/link"
import { AdminLoginForm } from "@/components/admin-login-form"

export const metadata = { title: "Ansattinnlogging | MACÉ CAFE" }

export default function AdminLoginPage() {
  return (
    <main className="admin-shell">
      <section className="admin-auth-card" aria-labelledby="admin-login-title">
        <Link href="/" className="admin-back-link">← Tilbake til MACÉ</Link>
        <p className="eyebrow olive">MACÉ CAFE · FOR ANSATTE</p>
        <h1 id="admin-login-title">Rediger menyen.</h1>
        <p className="admin-lede">Logg inn med den godkjente ansattadressen for å oppdatere menyen.</p>
        <AdminLoginForm />
      </section>
    </main>
  )
}
