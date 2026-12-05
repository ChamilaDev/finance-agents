import { Link } from "react-router-dom"

import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Not found"
        title="There’s nothing here"
        description="The page may have moved. Everything Tessera does starts from the overview."
        actions={
          <Button asChild>
            <Link to="/">Go to the overview</Link>
          </Button>
        }
      />
    </PageContainer>
  )
}
