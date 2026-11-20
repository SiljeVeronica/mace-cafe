import { createClient } from "@sanity/client"

export const SANITY_STUDIO_URL = "https://mace-cafe.sanity.studio/"

const sanity = createClient({
  projectId: "ia1p2t28",
  dataset: "production",
  apiVersion: "2026-11-20",
  useCdn: false,
})

export type SanityHours = { _key?: string; day: string; hours: string }
export type SanitySpecialHours = { _key?: string; date: string; label: string; hours: string }

export type SiteSettings = {
  heroEyebrow?: string
  heroTitle?: string
  heroSubtitle?: string
  heroImageUrl?: string
  heroImageAlt?: string
  menuEyebrow?: string
  menuTitle?: string
  menuIntro?: string
  liveMenuEyebrow?: string
  liveMenuTitle?: string
  emptyMenuText?: string
  visitEyebrow?: string
  visitTitle?: string
  hoursTitle?: string
  aboutTitle?: string
  aboutText?: string
  galleryEyebrow?: string
  galleryTitle?: string
  galleryIntro?: string
  address?: string
  mapsUrl?: string
  phone?: string
  email?: string
  instagramUrl?: string
  openingHours?: SanityHours[]
  specialHours?: SanitySpecialHours[]
  footerTagline?: string
  webDesignerName?: string
  webDesignerContact?: string
}

export type SanityMenuCategory = {
  _id: string
  title: string
  slug?: string
  description?: string
  imageAlt?: string
  imageUrl?: string
}

export type SanityMenuEntry = {
  _id: string
  name: string
  category?: string
  categoryId?: string
  categorySlug?: string
  description?: string
  price?: string
  imageAlt?: string
  imageUrl?: string
}

export type SanityGalleryImage = {
  _id: string
  altText?: string
  caption?: string
  imageUrl?: string
}

export type SanityAnnouncement = {
  _id: string
  title: string
  body?: string
  startsAt?: string
  endsAt?: string
}

const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  "heroImageUrl": heroImage.asset->url,
  heroImageAlt,
  menuEyebrow,
  menuTitle,
  menuIntro,
  liveMenuEyebrow,
  liveMenuTitle,
  emptyMenuText,
  visitEyebrow,
  visitTitle,
  hoursTitle,
  aboutTitle,
  aboutText,
  galleryEyebrow,
  galleryTitle,
  galleryIntro,
  address,
  mapsUrl,
  phone,
  email,
  instagramUrl,
  openingHours[]{_key, day, hours},
  specialHours[]{_key, date, label, hours},
  footerTagline,
  webDesignerName,
  webDesignerContact
}`

const menuCategoriesQuery = `*[_type == "menuCategory" && isFeatured == true] | order(sortOrder asc, title asc){
  _id,
  title,
  "slug": slug.current,
  description,
  imageAlt,
  "imageUrl": image.asset->url
}`

const menuEntriesQuery = `*[_type == "menuItem" && (!defined(isAvailable) || isAvailable == true)] | order(category->sortOrder asc, sortOrder asc, name asc){
  _id,
  name,
  description,
  price,
  "category": category->title,
  "categoryId": category._ref,
  "categorySlug": category->slug.current,
  imageAlt,
  "imageUrl": image.asset->url
}`

const galleryImagesQuery = `*[_type == "galleryImage" && (!defined(isVisible) || isVisible == true)] | order(sortOrder asc, _createdAt desc){
  _id,
  altText,
  caption,
  "imageUrl": image.asset->url
}`

const announcementsQuery = `*[_type == "announcement" && isPublished == true && (!defined(startsAt) || dateTime(startsAt) <= dateTime(now())) && (!defined(endsAt) || dateTime(endsAt) >= dateTime(now()))] | order(startsAt desc)[0...3]{
  _id,
  title,
  body,
  startsAt,
  endsAt
}`

export async function getMaceHomeContent() {
  const [settings, menuCategories, menuEntries, galleryImages, announcements] = await Promise.all([
    sanity.fetch<SiteSettings | null>(siteSettingsQuery),
    sanity.fetch<SanityMenuCategory[]>(menuCategoriesQuery),
    sanity.fetch<SanityMenuEntry[]>(menuEntriesQuery),
    sanity.fetch<SanityGalleryImage[]>(galleryImagesQuery),
    sanity.fetch<SanityAnnouncement[]>(announcementsQuery),
  ])

  return { settings, menuCategories, menuEntries, galleryImages, announcements }
}


export type MaceMenuCategory = {
  _id: string
  title: string
  slug?: string
  description?: string
}

export type MaceMenuItem = {
  _id: string
  name: string
  description?: string
  price?: string | number
  categoryId?: string
}

export async function getMaceMenu() {
  const categories = await sanity.fetch<MaceMenuCategory[]>(
    `*[_type == "menuCategory"] | order(sortOrder asc, title asc) {
      _id,
      title,
      "slug": slug.current,
      description
    }`
  )

  const items = await sanity.fetch<MaceMenuItem[]>(
    `*[_type == "menuItem" &&
      (!defined(isAvailable) || isAvailable == true)
    ] | order(sortOrder asc, name asc) {
      _id,
      name,
      description,
      price,
      "categoryId": category._ref
    }`
  )

  return { categories, items }
}
