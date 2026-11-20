import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schema"

const globalForPg = globalThis as typeof globalThis & { maceCafePool?: Pool }

export const pool = globalForPg.maceCafePool ?? new Pool({ connectionString: process.env.DATABASE_URL })

if (process.env.NODE_ENV !== "production") globalForPg.maceCafePool = pool

export const db = drizzle(pool, { schema })
