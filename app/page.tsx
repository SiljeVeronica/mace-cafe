import { MaceLanding } from "@/components/mace-landing"
import { getMaceHomeContent } from "@/lib/sanity"

export const dynamic = "force-dynamic"

export default async function Home() {
  const content = await getMaceHomeContent()
  return <MaceLanding {...content} />
}
