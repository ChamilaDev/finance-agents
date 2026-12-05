import type * as React from "react"

import { TableCell, TableRow } from "@/components/ui/table"

/** Full-width row shown when filters leave a table empty. */
export function TableEmpty({ colSpan, children }: { colSpan: number; children: React.ReactNode }) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={colSpan} className="h-24 text-center whitespace-normal text-[12.5px] text-ink-2">
        {children}
      </TableCell>
    </TableRow>
  )
}
