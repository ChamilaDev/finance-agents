import { useNavigate, useLocation } from "react-router-dom"

import { withAgent } from "./agent-link"
import { navItems } from "./nav"
import { AgentGlyph, Money, StatusTag } from "@/components/common"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { agents, expenses, invoices, payments } from "@/data/mock-data"

type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** "Search or ask Tessera": pages, agents, invoices, payments and expenses from the mock data. */
export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()

  const go = (to: string | { pathname: string; search: string }) => {
    onOpenChange(false)
    navigate(to)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search or ask Tessera"
      description="Search invoices, payments, expenses and agents"
      className="sm:max-w-[560px]"
    >
      <CommandInput placeholder="Search invoices, payments, expenses and agents…" />
      <CommandList className="max-h-[min(420px,60vh)]">
        <CommandEmpty>No matches. Try a customer, supplier or reference like INV-2207.</CommandEmpty>

        <CommandGroup heading="Go to">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <CommandItem key={item.to} value={`page ${item.label}`} onSelect={() => go(item.to)}>
                <Icon strokeWidth={1.9} />
                {item.label}
              </CommandItem>
            )
          })}
        </CommandGroup>
        <CommandSeparator />

        <CommandGroup heading="Agents">
          {agents.map((agent) => (
            <CommandItem
              key={agent.id}
              value={`agent ${agent.name} ${agent.role}`}
              onSelect={() => go({ pathname, search: withAgent(search, agent.id) })}
            >
              <AgentGlyph agent={agent.id} size={20} />
              <span className="font-medium">{agent.name}</span>
              <span className="text-ink-2">· {agent.role}</span>
              <span className="num ml-auto text-[11.5px] text-ink-3">{agent.sidebarMetric}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />

        <CommandGroup heading="Invoices">
          {invoices.map((invoice) => (
            <CommandItem
              key={invoice.ref}
              value={`invoice ${invoice.ref} ${invoice.party} ${invoice.status}`}
              onSelect={() => go(`/invoices?q=${encodeURIComponent(invoice.ref)}`)}
            >
              <span className="min-w-0 truncate font-medium">{invoice.party}</span>
              <span className="num shrink-0 text-[11.5px] text-ink-3">{invoice.ref}</span>
              <span className="ml-auto flex shrink-0 items-center gap-2.5">
                <StatusTag label={invoice.status} />
                <Money amount={invoice.amount} whole className="text-[12.5px]" />
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />

        <CommandGroup heading="Payments">
          {payments.map((payment) => (
            <CommandItem
              key={payment.ref}
              value={`payment ${payment.ref} ${payment.supplier} ${payment.status}`}
              onSelect={() => go(`/payments?q=${encodeURIComponent(payment.ref)}`)}
            >
              <span className="min-w-0 truncate font-medium">{payment.supplier}</span>
              <span className="num shrink-0 text-[11.5px] text-ink-3">{payment.ref}</span>
              <span className="ml-auto flex shrink-0 items-center gap-2.5">
                <StatusTag label={payment.status} />
                <Money amount={-payment.amount} signed whole className="text-[12.5px]" />
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />

        <CommandGroup heading="Expenses">
          {expenses.map((expense) => (
            <CommandItem
              key={expense.ref}
              value={`expense ${expense.ref} ${expense.merchant} ${expense.holder} ${expense.category}`}
              onSelect={() => go(`/expenses?q=${encodeURIComponent(expense.ref)}`)}
            >
              <span className="min-w-0 truncate font-medium">{expense.merchant}</span>
              <span className="num shrink-0 text-[11.5px] text-ink-3">{expense.ref}</span>
              <span className="ml-auto flex shrink-0 items-center gap-2.5">
                <StatusTag label={expense.status} />
                <Money amount={expense.amount} whole className="text-[12.5px]" />
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
