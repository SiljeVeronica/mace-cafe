import { createNeonAuth } from "@neon/auth/next/server"

let authInstance: ReturnType<typeof createNeonAuth> | undefined

export function getAuth() {
  if (authInstance) return authInstance

  const baseUrl = process.env.NEON_AUTH_BASE_URL
  const cookieSecret = process.env.NEON_AUTH_COOKIE_SECRET ?? process.env.BETTER_AUTH_SECRET

  if (!baseUrl || !cookieSecret) {
    throw new Error("Neon Auth environment is not configured")
  }

  authInstance = createNeonAuth({
    baseUrl,
    cookies: {
      secret: cookieSecret,
      sameSite: process.env.NODE_ENV === "development" ? "none" : "lax",
    },
  })

  return authInstance
}
