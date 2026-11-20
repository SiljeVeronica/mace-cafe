"use client"

import { deleteMenuItem, saveMenuItem, signOutMenuEditor } from "@/app/admin/actions"
import type { maceMenuItems } from "@/lib/db/schema"

type MenuItem = typeof maceMenuItems.$inferSelect

export function AdminMenuEditor({ items, email, status }: { items: MenuItem[]; email: string; status?: string }) {
  const statusText = status === "saved" ? "Endringene er lagret." : status === "deleted" ? "Menypunktet er slettet." : status === "invalid" ? "Kontroller feltene og prøv igjen." : null

  return (
    <main className="admin-editor-shell">
      <header className="admin-editor-header">
        <a href="/" className="wordmark">MACÉ<span>CAFE</span></a>
        <div className="admin-editor-user"><span>{email}</span><form action={signOutMenuEditor}><button type="submit">Logg ut</button></form></div>
      </header>
      <div className="admin-editor-content">
        <p className="eyebrow olive">ANSATTOPPSETT</p>
        <h1>Menyen <em>vår.</em></h1>
        <p className="admin-lede">Legg til, endre eller skjul menypunkter. Endringer publiseres på nettsiden når de lagres.</p>
        {statusText && <p className="admin-status" role="status">{statusText}</p>}

        <section className="admin-item-list" aria-labelledby="existing-items-title">
          <h2 id="existing-items-title">Menypunkter ({items.length})</h2>
          {items.length === 0 && <p className="admin-empty">Ingen menypunkter ennå. Legg inn dagens utvalg under.</p>}
          {items.map((item) => (
            <article className="admin-item-card" key={item.id}>
              <form action={saveMenuItem} className="admin-item-form">
                <input type="hidden" name="id" value={item.id} />
                <label className="admin-field"><span>Navn</span><input name="name" defaultValue={item.name} maxLength={120} required /></label>
                <label className="admin-field"><span>Kategori</span><input name="category" defaultValue={item.category} maxLength={60} required /></label>
                <label className="admin-field"><span>Beskrivelse</span><textarea name="description" defaultValue={item.description} maxLength={500} rows={2} /></label>
                <div className="admin-item-meta">
                  <label className="admin-field"><span>Pris (valgfritt)</span><input name="price" defaultValue={item.price} maxLength={40} placeholder="f.eks. 49 kr" /></label>
                  <label className="admin-field"><span>Rekkefølge</span><input name="sortOrder" type="number" defaultValue={item.sortOrder} min={0} max={999999} /></label>
                  <label className="admin-checkbox"><input name="isAvailable" type="checkbox" defaultChecked={item.isAvailable} /><span>Vis på nettsiden</span></label>
                </div>
                <div className="admin-form-actions"><button className="admin-primary-button" type="submit">Lagre endringer</button></div>
              </form>
              <form action={deleteMenuItem} className="admin-delete-form"><input type="hidden" name="id" value={item.id} /><button type="submit" aria-label={`Slett ${item.name}`}>Slett</button></form>
            </article>
          ))}
        </section>

        <section className="admin-new-item" aria-labelledby="new-item-title">
          <h2 id="new-item-title">Legg til menypunkt</h2>
          <form action={saveMenuItem} className="admin-item-form">
            <label className="admin-field"><span>Navn</span><input name="name" maxLength={120} required placeholder="Navn på rett eller drikke" /></label>
            <label className="admin-field"><span>Kategori</span><input name="category" maxLength={60} required placeholder="For eksempel kaffe, lunsj eller bakst" /></label>
            <label className="admin-field"><span>Beskrivelse</span><textarea name="description" maxLength={500} rows={3} placeholder="Kort beskrivelse (valgfritt)" /></label>
            <div className="admin-item-meta">
              <label className="admin-field"><span>Pris (valgfritt)</span><input name="price" maxLength={40} placeholder="f.eks. 49 kr" /></label>
              <label className="admin-field"><span>Rekkefølge</span><input name="sortOrder" type="number" defaultValue={0} min={0} max={999999} /></label>
              <label className="admin-checkbox"><input name="isAvailable" type="checkbox" defaultChecked /><span>Vis på nettsiden</span></label>
            </div>
            <div className="admin-form-actions"><button className="admin-primary-button" type="submit">Legg til på menyen</button></div>
          </form>
        </section>
        <a href="/" className="admin-back-link admin-bottom-link">Se nettsiden ↗</a>
      </div>
    </main>
  )
}
