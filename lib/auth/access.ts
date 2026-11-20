export function isMenuEditorEmail(email: string | null | undefined) {
  if (!email) return false

  const allowedEmails = process.env.MACE_ADMIN_EMAIL
    ?.split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)

  return Boolean(allowedEmails?.includes(email.trim().toLowerCase()))
}
