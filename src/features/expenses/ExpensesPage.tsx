import { PageHeader } from "@/components/common"
import { PageContainer } from "@/components/layout/PageContainer"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"

export default function ExpensesPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Expenses · run by Milo"
        title="Expenses"
        description="Card and reimbursed spend, coded and checked against policy and each team’s usual pattern."
      />
      <ScreenPlaceholder reference="Expenses.dc.html" contents="Expense KPIs, where the money went, Milo’s panel and all expenses." />
    </PageContainer>
  )
}
