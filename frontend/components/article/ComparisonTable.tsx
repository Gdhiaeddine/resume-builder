'use client'

import { Check, X } from 'lucide-react'

interface ComparisonTableProps {
  headers: string[]
  rows: {
    label: string
    values: (string | boolean)[]
  }[]
}

export function ComparisonTable({ headers, rows }: ComparisonTableProps) {
  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-secondary/50">
              {headers.map((header, i) => (
                <th
                  key={header}
                  className="px-6 py-4 text-left text-sm font-semibold text-foreground"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.label}
                className={i % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}
              >
                <td className="px-6 py-4 text-sm font-medium text-foreground">
                  {row.label}
                </td>
                {row.values.map((value, j) => (
                  <td key={j} className="px-6 py-4 text-sm text-muted-foreground">
                    {typeof value === 'boolean' ? (
                      value ? (
                        <Check className="size-5 text-success" />
                      ) : (
                        <X className="size-5 text-red-400" />
                      )
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
