import { redirect } from "next/navigation"
import { SANITY_STUDIO_URL } from "@/lib/sanity"

export default function AdminLoginPage() {
  redirect(SANITY_STUDIO_URL)
}
