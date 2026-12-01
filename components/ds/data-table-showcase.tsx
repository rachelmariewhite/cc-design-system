"use client"

import { useEffect, useState } from "react"
import { ArrowUpDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Maximize2, Minimize2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Eyebrow, Panel, Spec } from "./primitives"

type Align = "left" | "center" | "right"

const columns: { key: string; label: string; align: Align; sortable?: boolean }[] = [
  { key: "part", label: "Part Number", align: "left" },
  { key: "description", label: "Part Description", align: "left" },
  { key: "category", label: "Part Category", align: "left" },
  { key: "uom", label: "UOM", align: "center", sortable: true },
  { key: "stock", label: "Stock Available", align: "right", sortable: true },
  { key: "ft", label: "FT Available", align: "right", sortable: true },
]

const rows = [
  { part: "050-1600S", gauge: "12 BARE", rest: "CU SOL SD 1250FT RL", uom: "rl", stock: 62, ft: 77500 },
  { part: "050-1800M", gauge: "10 BARE", rest: "CU SOL SD 2500FT RL", uom: "rl", stock: 0, ft: 0 },
  { part: "050-1800S", gauge: "10 BARE", rest: "CU SOL SD 800FT RL", uom: "rl", stock: 69, ft: 55200 },
  { part: "050-2000A", gauge: "8 BARE", rest: "CU SOL SD 25FT COIL", uom: "ctn", stock: 792, ft: 19800 },
  { part: "050-2000A3", gauge: "8 BARE", rest: "CU SOL SD 15FT COIL", uom: "ctn", stock: 330, ft: 4950 },
  { part: "050-2000B", gauge: "8 BARE", rest: "CU SOL SD 50FT COIL", uom: "ctn", stock: 315, ft: 15750 },
  { part: "050-2000J", gauge: "8 BARE", rest: "CU SOL SD 500FT RL", uom: "rl", stock: 33, ft: 16500 },
  { part: "050-2000K", gauge: "8 BARE", rest: "CU SOL SD 1000FT RL", uom: "rl", stock: -2, ft: -2000 },
  { part: "050-2000M", gauge: "8 BARE", rest: "CU SOL SD 2500FT RL", uom: "rl", stock: -2, ft: -5000 },
  { part: "050-2000P", gauge: "8 BARE", rest: "CU SOL SD 5000FT RL", uom: "rl", stock: 2, ft: 10000 },
]

const alignClass: Record<Align, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
}

const justifyClass: Record<Align, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
}

const number = new Intl.NumberFormat("en-US")

const rules = [
  { label: "Left", detail: "Part Number, Part Description, Part Category. Text reads left to right, so it scans from the left edge." },
  { label: "Center", detail: "UOM. Short fixed-width codes (rl, ctn) sit centered in a chip." },
  { label: "Right", detail: "Stock Available, FT Available. Numbers align on the ones digit so magnitudes compare at a glance." },
  { label: "Negative", detail: "Backordered quantities use text-destructive with a leading minus. Never color alone." },
]

function Quantity({ value, unit }: { value: number; unit?: string }) {
  return (
    <span className={cn("tabular-nums", value < 0 ? "text-destructive" : "text-foreground")}>
      {number.format(value)}
      {unit ? ` ${unit}` : ""}
    </span>
  )
}

function PagerButton({ label, children, active }: { label: string; children: React.ReactNode; active?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-full text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "bg-action font-bold text-action-foreground" : "text-foreground hover:bg-muted",
      )}
    >
      {children}
    </button>
  )
}

function Toolbar({ position, fullscreen, onToggle }: { position: "top" | "bottom"; fullscreen: boolean; onToggle: () => void }) {
  const id = `rows-per-page-${position}`
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 px-4 py-3",
        position === "top" ? "border-b border-border" : "border-t border-border",
      )}
    >
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <label htmlFor={id}>Rows per page</label>
        <select
          id={id}
          defaultValue="10"
          className="h-9 rounded-full border border-border bg-card px-3 text-sm text-foreground"
        >
          <option>10</option>
          <option>25</option>
          <option>50</option>
        </select>
        <span aria-hidden="true" className="h-4 w-px bg-border" />
        <span>Page 1 of 786</span>
      </div>
      <div className="flex items-center gap-1">
        <nav aria-label={`Pagination ${position}`} className="flex items-center gap-1">
          <PagerButton label="First page"><ChevronsLeft className="size-4" aria-hidden="true" /></PagerButton>
          <PagerButton label="Previous page"><ChevronLeft className="size-4" aria-hidden="true" /></PagerButton>
          <PagerButton label="Page 1" active>1</PagerButton>
          <PagerButton label="Page 2">2</PagerButton>
          <PagerButton label="Page 3">3</PagerButton>
          <PagerButton label="Next page"><ChevronRight className="size-4" aria-hidden="true" /></PagerButton>
          <PagerButton label="Last page"><ChevronsRight className="size-4" aria-hidden="true" /></PagerButton>
        </nav>
        {position === "top" && (
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={fullscreen}
            className="ml-2 inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {fullscreen ? <Minimize2 className="size-4" aria-hidden="true" /> : <Maximize2 className="size-4" aria-hidden="true" />}
            <span className="sr-only">{fullscreen ? "Exit full screen" : "View full screen"}</span>
          </button>
        )}
      </div>
    </div>
  )
}

function ProductTable() {
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    if (!fullscreen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFullscreen(false)
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [fullscreen])

  const toggle = () => setFullscreen((v) => !v)

  return (
    <div className={cn(fullscreen && "fixed inset-0 z-50 flex flex-col bg-background p-4 md:p-8")}>
      <div className={cn("flex flex-col overflow-hidden rounded-2xl border border-border bg-card", fullscreen && "min-h-0 flex-1")}>
        <Toolbar position="top" fullscreen={fullscreen} onToggle={toggle} />
        <div className={cn("overflow-x-auto", fullscreen && "min-h-0 flex-1 overflow-y-auto")}>
          <table
            className={cn(
              "w-full min-w-[44rem] border-collapse text-sm lg:min-w-0",
              fullscreen ? "[&_td]:px-6 [&_th]:px-6" : "[&_td]:px-3 [&_th]:px-3 xl:[&_td]:px-4 xl:[&_th]:px-4",
            )}
          >
            <caption className="sr-only">Product search results, Bare Copper</caption>
            <thead className={cn(fullscreen && "sticky top-0")}>
              <tr className="bg-action text-action-foreground">
                {columns.map((col) => (
                  <th key={col.key} scope="col" className={cn("h-11 font-medium whitespace-nowrap", alignClass[col.align])}>
                    <span className={cn("inline-flex w-full items-center gap-1.5", justifyClass[col.align])}>
                      {col.label}
                      {col.sortable && <ArrowUpDown className="size-3.5 opacity-70" aria-hidden="true" />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.part} className="h-11 border-b border-border last:border-b-0 hover:bg-muted/50">
                  <td className="text-left font-bold whitespace-nowrap text-link">{row.part}</td>
                  <td
                    title={`${row.gauge} ${row.rest}`}
                    className={cn("text-left whitespace-nowrap text-foreground", !fullscreen && "max-w-44 truncate xl:max-w-none")}
                  >
                    <span className="font-bold text-link">{row.gauge}</span> {row.rest}
                  </td>
                  <td className="text-left whitespace-nowrap text-foreground">BARE COPPER</td>
                  <td className="text-center">
                    <span className="inline-flex min-w-9 justify-center rounded-[4px] border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {row.uom}
                    </span>
                  </td>
                  <td className="text-right whitespace-nowrap">
                    <Quantity value={row.stock} />
                  </td>
                  <td className="text-right whitespace-nowrap">
                    <Quantity value={row.ft} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Toolbar position="bottom" fullscreen={fullscreen} onToggle={toggle} />
      </div>
    </div>
  )
}

export function DataTableShowcase() {
  return (
    <div className="flex flex-col gap-8">
      <ProductTable />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {rules.map((rule) => (
          <Panel key={rule.label} className="flex flex-col gap-2 p-6">
            <Eyebrow>{rule.label}</Eyebrow>
            <p className="text-sm leading-relaxed text-foreground text-pretty">{rule.detail}</p>
          </Panel>
        ))}
      </div>

      <Panel className="flex flex-col gap-2 p-6">
        <Eyebrow>Spec from cdeweb.cerrowire.com, Quotes</Eyebrow>
        <Spec>{"card: rounded-2xl · border border-border · bg-card · toolbar top and bottom (rows per page, page count, pagination)"}</Spec>
        <Spec>{"header: h-11 (44px) · bg-action #F0721F · text-action-foreground · font-medium · sort icon after label on sortable columns"}</Spec>
        <Spec>{"row: h-11 (44px) · px-6 (24px) cells full screen, px-3 to px-4 inline · border-b border-border · white rows, hover:bg-muted/50"}</Spec>
        <Spec>{"part number + gauge: text-link font-bold · UOM: centered chip · numbers: tabular-nums, right-aligned · long text truncates with an ellipsis and a title tooltip"}</Spec>
        <Spec>{"pagination: size-9 round buttons · active page bg-action · full screen toggle in the top toolbar, Esc to exit"}</Spec>
      </Panel>
    </div>
  )
}
