import type { TableRow } from "@/types/table"

export function Table({ head, rows }: { head: string[]; rows: TableRow[] }) {
  return (
    <div className="overflow-x-auto border border-border">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            {head.map((heading) => (
              <th key={heading} className="px-4 py-2.5 text-xs font-normal text-subtle-foreground">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-border-subtle last:border-0">
              {head.map((heading, column) => (
                <td key={heading} className="px-4 py-2.5 align-top text-foreground-secondary">
                  {row.cells[column]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
