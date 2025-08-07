"use client"

import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  flexRender
} from "@tanstack/react-table"
import { useState } from "react"

type Insight = {
  campaign: string
  impressions: number
  ctr: number
  conversions: number
  revenue: number
}

const defaultData: Insight[] = [
  {
    campaign: "Summer Sale",
    impressions: 1200000,
    ctr: 3.21,
    conversions: 450,
    revenue: 150000,
  },
  {
    campaign: "Festive Offers",
    impressions: 950000,
    ctr: 4.78,
    conversions: 510,
    revenue: 180000,
  },
  {
    campaign: "Brand Awareness",
    impressions: 2000000,
    ctr: 2.45,
    conversions: 320,
    revenue: 125000,
  },
]

const columns: ColumnDef<Insight>[] = [
  {
    header: "Campaign",
    accessorKey: "campaign",
  },
  {
    header: "Impressions",
    accessorKey: "impressions",
  },
  {
    header: "CTR (%)",
    accessorKey: "ctr",
  },
  {
    header: "Conversions",
    accessorKey: "conversions",
  },
  {
    header: "Revenue (₹)",
    accessorKey: "revenue",
  },
]

export default function InsightsTable() {
  const [data] = useState(() => [...defaultData])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <div className="rounded-md border">
      <table className="min-w-full text-sm">
        <thead className="bg-muted">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id} className="px-4 py-2 text-left font-semibold">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="border-b hover:bg-accent">
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="px-4 py-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
