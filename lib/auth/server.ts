import { createNeonAuth } from "@neon/auth/next/server"

const cookieSecret = process.env.NEON_AUTH_COOKIE_SECRET ?? process.env.BETTER_AUTH_SECRET

if (!process.env.NEON_AUTH_BASE_URL || !cookieSecret) {
  throw new Error("Neon Auth environment is not configured")
}

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL,
  cookies: {
    secret: cookieSecret,
    sameSite: process.env.NODE_ENV === "development" ? "none" : "lax",
  },
})
