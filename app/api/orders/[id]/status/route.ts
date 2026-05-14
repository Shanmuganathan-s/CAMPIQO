import type { NextRequest } from "next/server"
import { db } from "@/lib/mock-db"

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const body = await req.json()
  const { id } = await params
  const idx = db.orders.findIndex((o) => o.id === id)
  if (idx === -1) return new Response("Not found", { status: 404 })
  db.orders[idx].status = body.status
  return Response.json(db.orders[idx])
}
