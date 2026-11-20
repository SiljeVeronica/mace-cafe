"use server"

import { getAuth } from "@/lib/auth/server"
import { isMenuEditorEmail } from "@/lib/auth/access"
import { db } from "@/lib/db"
import { maceMenuItems } from "@/lib/db/schema"
import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

async function requireMenuEditor() {
  const { data } = await getAuth().getSession()

  if (!isMenuEditorEmail(data?.user?.email)) {
    redirect("/admin/login")
  }
}

function value(formData: FormData, key: string, maxLength: number) {
  const raw = formData.get(key)
  if (typeof raw !== "string") return ""
  return raw.trim().slice(0, maxLength)
}

export async function saveMenuItem(formData: FormData) {
  await requireMenuEditor()

  const id = value(formData, "id", 36)
  const name = value(formData, "name", 120)
  const category = value(formData, "category", 60)
  const description = value(formData, "description", 500)
  const price = value(formData, "price", 40)
  const orderText = value(formData, "sortOrder", 8)
  const sortOrder = Number.parseInt(orderText || "0", 10)

  if (!name || !category || !Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 999999) {
    redirect("/admin?status=invalid")
  }

  const values = {
    name,
    category,
    description,
    price,
    isAvailable: formData.get("isAvailable") === "on",
    sortOrder,
    updatedAt: new Date(),
  }

  if (id) {
    await db.update(maceMenuItems).set(values).where(eq(maceMenuItems.id, id))
  } else {
    await db.insert(maceMenuItems).values(values)
  }

  revalidatePath("/")
  revalidatePath("/admin")
  redirect("/admin?status=saved")
}

export async function deleteMenuItem(formData: FormData) {
  await requireMenuEditor()
  const id = value(formData, "id", 36)
  if (!id) redirect("/admin?status=invalid")

  await db.delete(maceMenuItems).where(eq(maceMenuItems.id, id))
  revalidatePath("/")
  revalidatePath("/admin")
  redirect("/admin?status=deleted")
}

export async function signOutMenuEditor() {
  await requireMenuEditor()
  await getAuth().signOut()
  redirect("/admin/login")
}
