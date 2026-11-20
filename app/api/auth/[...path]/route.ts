import { getAuth } from "@/lib/auth/server"

function authHandlers() {
  return getAuth().handler()
}

export async function GET(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return authHandlers().GET(request, context)
}

export async function POST(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return authHandlers().POST(request, context)
}

export async function PUT(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return authHandlers().PUT(request, context)
}

export async function PATCH(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return authHandlers().PATCH(request, context)
}

export async function DELETE(request: Request, context: { params: Promise<{ path: string[] }> }) {
  return authHandlers().DELETE(request, context)
}
