import type { ReactNode } from "react"
import { localDescriptions } from "./local-descriptions"

export default async function ProductLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const showHeading = ["p1", "p2", "p3"].includes(id)

  return (
    <div className="space-y-6">
      <main>{children}</main>
      {showHeading && (
        <section aria-labelledby="product-descriptions-heading" className="pt-2">
          <h2 id="product-descriptions-heading" className="text-xl font-semibold text-foreground text-balance">
            Product Descriptions
          </h2>
          {localDescriptions[id] && (
            <div className="mt-2">
              <p className="whitespace-pre-line text-sm text-foreground">{localDescriptions[id]}</p>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
