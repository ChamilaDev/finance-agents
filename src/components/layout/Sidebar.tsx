import { useState } from "react"
import type * as React from "react"
import { Link, matchPath, useLocation } from "react-router-dom"
import { Bell, Check, ChevronsUpDown, Moon, Plus, Search, Settings, Sun } from "lucide-react"
import { toast } from "sonner"

import { withAgent } from "./agent-link"
import { navGroups, type NavItem } from "./nav"
import { TesseraMark } from "./TesseraMark"
import { AgentGlyph, StatusTag } from "@/components/common"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { agents, company, user, waitingOnYou } from "@/data/mock-data"
import { useAgentState } from "@/lib/agent-state"
import { useTheme } from "@/lib/theme"
import { useApprovalQueue } from "@/lib/approval-queue"
import { cn } from "@/lib/utils"

// The sidebar is dark in both themes and uses only the sidebar-* tokens (plus lime for agents).

type SidebarProps = {
  /** 64px icon rail with tooltips instead of the full 232px sidebar. */
  collapsed: boolean
  onOpenSearch: () => void
  /** Called after any navigation, e.g. to close the mobile sheet. */
  onNavigate?: () => void
}

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent)

/** Wraps a control in a right-side tooltip, only in rail mode. */
function RailTip({ enabled, label, children }: { enabled: boolean; label: React.ReactNode; children: React.ReactElement }) {
  if (!enabled) return children
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={10}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

const hoverRow = "hover:bg-white/6 hover:text-white"
const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-accent-foreground"

export function Sidebar({ collapsed, onOpenSearch, onNavigate }: SidebarProps) {
  return (
    <nav
      aria-label="Main"
      className={cn(
        "flex h-full flex-col overflow-y-auto bg-sidebar px-3 pt-[18px] pb-3.5 text-sidebar-foreground *:shrink-0",
        collapsed ? "w-16 items-center" : "w-[232px]"
      )}
    >
      <Link
        to="/"
        onClick={onNavigate}
        aria-label="Tessera home"
        className={cn("flex items-center gap-2.5 rounded-sm text-sidebar-strong", collapsed ? "justify-center" : "px-2.5", focusRing)}
      >
        <TesseraMark />
        {collapsed ? null : <span className="text-base font-semibold tracking-[-0.02em]">Tessera</span>}
      </Link>

      <WorkspaceSwitcher collapsed={collapsed} />

      <RailTip enabled={collapsed} label={`Search or ask Tessera (${isMac ? "⌘" : "Ctrl"} K)`}>
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label={collapsed ? "Search or ask Tessera" : undefined}
          aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
          className={cn(
            "mt-2 flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-sm whitespace-nowrap bg-white/6 text-[12.5px] text-sidebar-foreground transition-colors hover:bg-white/10 hover:text-white",
            collapsed ? "w-10 justify-center" : "w-full px-2",
            focusRing
          )}
        >
          <Search className="size-[15px]" strokeWidth={1.9} aria-hidden="true" />
          {collapsed ? null : (
            <>
              <span className="min-w-0 truncate">Search or ask Tessera</span>
              <span className="num ml-auto shrink-0 text-[10.5px] tracking-[-0.02em] whitespace-nowrap text-sidebar-muted">{isMac ? "⌘ K" : "Ctrl K"}</span>
            </>
          )}
        </button>
      </RailTip>

      {navGroups.map((group) => (
        <div key={group.label} role="group" aria-label={group.label} className={cn("flex flex-col gap-px", collapsed && "items-center")}>
          <GroupLabel collapsed={collapsed}>{group.label}</GroupLabel>
          {group.items.map((item) => (
            <SidebarLink key={item.to} item={item} collapsed={collapsed} onNavigate={onNavigate} />
          ))}
        </div>
      ))}

      <AgentsRunning collapsed={collapsed} onNavigate={onNavigate} />

      <div className="min-h-5 flex-1 shrink!" />

      <BottomButtons collapsed={collapsed} onNavigate={onNavigate} />

      <RailTip enabled={collapsed} label={`${user.name} · ${user.role}`}>
        <div
          tabIndex={collapsed ? 0 : undefined}
          aria-label={collapsed ? `${user.name}, ${user.role}` : undefined}
          role={collapsed ? "img" : undefined}
          className={cn(
            "flex items-center gap-2.5 border-t border-sidebar-line pt-2.5",
            collapsed ? "w-10 justify-center rounded-sm" : "px-2.5",
            collapsed && focusRing
          )}
        >
          <span
            aria-hidden="true"
            className="grid size-[30px] shrink-0 place-items-center rounded-full bg-lime text-[11px] font-bold text-lime-ink"
          >
            {user.initials}
          </span>
          {collapsed ? null : (
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-sidebar-strong">{user.name}</p>
              <p className="truncate text-[11.5px] text-sidebar-muted">{user.role}</p>
            </div>
          )}
        </div>
      </RailTip>
    </nav>
  )
}

function GroupLabel({ collapsed, children }: { collapsed: boolean; children: React.ReactNode }) {
  if (collapsed) return <span aria-hidden="true" className="mx-auto mt-3.5 mb-2 block h-px w-6 bg-sidebar-line" />
  return (
    <p className="mt-[18px] mb-1.5 px-2.5 text-[10.5px] font-semibold tracking-[0.09em] text-sidebar-muted uppercase">
      {children}
    </p>
  )
}

function WorkspaceSwitcher({ collapsed }: { collapsed: boolean }) {
  return (
    <DropdownMenu>
      <RailTip enabled={collapsed} label={`${company.short} · GBP · London`}>
        <DropdownMenuTrigger
          aria-label={`Workspace: ${company.short}, GBP, ${company.city}. Switch workspace`}
          className={cn(
            "mt-4 flex cursor-pointer items-center gap-2.5 rounded-md border border-sidebar-line bg-sidebar-raised text-left text-[13px] font-medium text-sidebar-strong transition-colors hover:bg-white/8",
            collapsed ? "size-10 justify-center p-0" : "w-full px-2.5 py-2",
            focusRing
          )}
        >
          <span
            aria-hidden="true"
            className="grid size-[26px] shrink-0 place-items-center rounded-sm bg-sidebar-strong text-[10px] font-bold text-sidebar"
          >
            {company.initials}
          </span>
          {collapsed ? null : (
            <>
              <span className="min-w-0 flex-1">
                <span className="block truncate">{company.short}</span>
                <span className="block text-[11px] font-normal text-sidebar-muted">
                  {company.currency} · {company.city}
                </span>
              </span>
              <ChevronsUpDown className="size-3.5 text-sidebar-muted" strokeWidth={1.9} aria-hidden="true" />
            </>
          )}
        </DropdownMenuTrigger>
      </RailTip>
      <DropdownMenuContent side={collapsed ? "right" : "bottom"} align="start" className="w-[232px]">
        <DropdownMenuLabel className="eyebrow">Workspaces</DropdownMenuLabel>
        <DropdownMenuItem className="gap-2.5 py-1.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-sm bg-ink text-[10px] font-bold text-bg">
            {company.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-medium">{company.short}</span>
            <span className="block text-[11.5px] text-ink-2">
              {company.currency} · {company.city}
            </span>
          </span>
          <Check className="size-4 text-emerald-text" strokeWidth={1.9} aria-label="Current workspace" />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => toast("Adding a workspace isn’t part of the demo.")}>
          <Plus strokeWidth={1.9} />
          Add a workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function SidebarLink({ item, collapsed, onNavigate }: { item: NavItem; collapsed: boolean; onNavigate?: () => void }) {
  const Icon = item.icon
  const approvals = useApprovalQueue().rows.length
  const count = item.liveCount === "approvals" ? approvals || undefined : item.count
  const badge =
    count !== undefined ? (
      <span
        aria-hidden="true"
        className={cn(
          "num rounded-[4px] leading-none",
          item.alert ? "bg-sidebar-neg-soft text-sidebar-neg" : "bg-white/8 text-sidebar-strong",
          collapsed
            ? "absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center px-1 text-[10px]"
            : "ml-auto px-1.5 py-[3px] text-[11px]"
        )}
      >
        {count}
      </span>
    ) : null

  // Active state is computed here (not via NavLink's className function) because the rail tooltip
  // wraps the link in a Radix Slot, which only merges string classNames.
  const { pathname } = useLocation()
  const isActive = matchPath({ path: item.to, end: item.to === "/" }, pathname) !== null

  return (
    <RailTip enabled={collapsed} label={count !== undefined ? `${item.label} · ${count}` : item.label}>
      <Link
        to={item.to}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "relative flex h-[34px] items-center gap-2.5 rounded-sm text-[13.5px] font-medium transition-colors",
          collapsed ? "w-10 justify-center" : "px-2.5",
          isActive ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground" : cn("text-sidebar-foreground", hoverRow),
          focusRing
        )}
      >
        <Icon className="size-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
        <span className={collapsed ? "sr-only" : undefined}>{item.label}</span>
        {badge}
        {count !== undefined ? <span className="sr-only">, {count} {item.countLabel}</span> : null}
      </Link>
    </RailTip>
  )
}

function AgentsRunning({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const { pathname, search } = useLocation()
  const { paused } = useAgentState()

  return (
    <div role="group" aria-label="Agents running" className={cn("flex flex-col gap-px", collapsed && "items-center")}>
      {collapsed ? (
        <span aria-hidden="true" className="mx-auto mt-3.5 mb-2 block h-px w-6 bg-sidebar-line" />
      ) : (
        <p className="mt-[18px] mb-1.5 flex items-center gap-1.5 px-2.5 text-[10.5px] font-semibold tracking-[0.09em] text-sidebar-muted uppercase">
          Agents running
          <span aria-hidden="true" className="size-1.5 rounded-full bg-sidebar-live outline-3 outline-sidebar-live-soft" />
        </p>
      )}
      {agents.map((agent) => {
        const isPaused = paused.has(agent.id)
        const metric = isPaused ? "Paused" : agent.sidebarMetric
        return (
        <RailTip key={agent.id} enabled={collapsed} label={`${agent.name} · ${metric}`}>
          <Link
            to={{ pathname, search: withAgent(search, agent.id) }}
            onClick={onNavigate}
            aria-label={`Open ${agent.name}, ${agent.role}: ${metric}`}
            className={cn(
              "flex items-center gap-2.5 rounded-sm text-[12.5px] text-sidebar-foreground transition-colors",
              collapsed ? "size-8 justify-center" : "px-2.5 py-1.5",
              hoverRow,
              focusRing
            )}
          >
            <AgentGlyph agent={agent.id} size={20} className={isPaused ? "opacity-45" : undefined} />
            {collapsed ? null : (
              <>
                <span>{agent.name}</span>
                <span
                  className={cn(
                    "num ml-auto text-[11px]",
                    agent.sidebarTone === "neg" && !isPaused ? "text-sidebar-neg" : "text-sidebar-muted"
                  )}
                >
                  {metric}
                </span>
              </>
            )}
          </Link>
        </RailTip>
        )
      })}
    </div>
  )
}

const NEW_NOTIFICATIONS = waitingOnYou.filter((item) => item.tone !== "blue").length

function BottomButtons({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const { theme, toggleTheme } = useTheme()
  const [unread, setUnread] = useState(NEW_NOTIFICATIONS)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const nextTheme = theme === "dark" ? "light" : "dark"

  const squareButton = cn(
    "relative inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-sidebar-line text-sidebar-foreground transition-colors",
    hoverRow,
    focusRing
  )
  const ThemeIcon = theme === "dark" ? Sun : Moon

  return (
    <div className={cn("flex gap-1 pb-2.5", collapsed ? "flex-col items-center" : "px-1")}>
      <RailTip enabled={collapsed} label={`Theme: switch to ${nextTheme}`}>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Theme: switch to ${nextTheme} mode`}
          className={cn(
            collapsed
              ? squareButton
              : cn(
                  "inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-sidebar-line text-xs font-medium text-sidebar-foreground transition-colors",
                  hoverRow,
                  focusRing
                )
          )}
        >
          <ThemeIcon className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
          {collapsed ? null : "Theme"}
        </button>
      </RailTip>

      <Popover open={notificationsOpen} onOpenChange={setNotificationsOpen}>
        <RailTip enabled={collapsed} label="Notifications">
          <PopoverTrigger aria-label={unread > 0 ? `Notifications, ${unread} new` : "Notifications"} className={squareButton}>
            <Bell className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
            {unread > 0 ? (
              <span aria-hidden="true" className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-sidebar-neg" />
            ) : null}
          </PopoverTrigger>
        </RailTip>
        <PopoverContent side="right" align="end" sideOffset={12} className="w-[340px] gap-0 p-0">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-[15px] leading-[22px]">Notifications</h2>
            <span className="num text-[12.5px] text-ink-2">{unread > 0 ? `${unread} new` : "All read"}</span>
          </div>
          <ul>
            {waitingOnYou.map((item) => (
              <li key={item.title} className="border-b border-line last:border-b-0">
                <Link
                  to={item.to}
                  onClick={() => {
                    setNotificationsOpen(false)
                    onNavigate?.()
                  }}
                  className="flex flex-col gap-1.5 px-4 py-3 outline-none hover:bg-sunken focus-visible:bg-sunken"
                >
                  <span className="flex items-center justify-between gap-3">
                    <StatusTag label={item.tag} tone={item.tone} />
                    <span className="num text-[12.5px] font-medium text-ink">{item.amount}</span>
                  </span>
                  <span className="text-[13.5px] font-medium text-ink">{item.title}</span>
                  <span className="text-[12px] leading-4 text-ink-2">{item.context}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-line px-4 py-2.5">
            <button
              type="button"
              disabled={unread === 0}
              onClick={() => setUnread(0)}
              className="cursor-pointer rounded-sm text-[12.5px] font-medium text-emerald-text outline-none hover:underline focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default disabled:text-ink-3 disabled:no-underline"
            >
              Mark all as read
            </button>
          </div>
        </PopoverContent>
      </Popover>

      <RailTip enabled={collapsed} label="Settings">
        <button
          type="button"
          aria-label="Settings"
          onClick={() => toast("Settings aren’t part of the demo.")}
          className={squareButton}
        >
          <Settings className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
        </button>
      </RailTip>
    </div>
  )
}
