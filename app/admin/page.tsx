import { redirect } from "next/navigation"
import { getAuth } from "@/lib/auth/server"
import { isMenuEditorEmail } from "@/lib/auth/access"
import { db } from "@/lib/db"
import { maceMenuItems } from "@/lib/db/schema"
import { asc } from "drizzle-orm"
import { AdminMenuEditor } from "@/components/admin-menu-editor"

export const dynamic = "force-dynamic"
export const metadata = { title: "Rediger meny | MACÉ CAFE" }

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { data } = await getAuth().getSession()
  const email = data?.user?.email

  if (!email || !isMenuEditorEmail(email)) redirect("/admin/login")

  const items = await db.select().from(maceMenuItems).orderBy(asc(maceMenuItems.category), asc(maceMenuItems.sortOrder), asc(maceMenuItems.name))
  const { status } = await searchParams

  return <AdminMenuEditor items={items} email={data.user.email} status={status} />
}
