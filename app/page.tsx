import { asc, eq } from "drizzle-orm"
import { MaceLanding } from "@/components/mace-landing"
import { db } from "@/lib/db"
import { maceMenuItems } from "@/lib/db/schema"

export const dynamic = "force-dynamic"

export default async function Home() {
  const menuEntries = await db
    .select()
    .from(maceMenuItems)
    .where(eq(maceMenuItems.isAvailable, true))
    .orderBy(asc(maceMenuItems.category), asc(maceMenuItems.sortOrder), asc(maceMenuItems.name))

  return <MaceLanding menuEntries={menuEntries} />
}
