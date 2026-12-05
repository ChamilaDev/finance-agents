import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { PageHeader } from "@/components/common"
import { Button } from "@/components/ui/button"
import { company } from "@/data/mock-data"

// Temporary start page until the AppShell and screens are built.
export default function StartPage() {
  return (
    <main className="mx-auto max-w-[1360px] px-10 pt-8 pb-14">
      <PageHeader
        eyebrow="Project set up"
        title="Tessera"
        description={`Finance operations for ${company.name}. Screens are not built yet.`}
        actions={
          <Button asChild>
            <Link to="/kit">
              Open component kit
              <ArrowRight strokeWidth={1.9} />
            </Link>
          </Button>
        }
      />
    </main>
  )
}
