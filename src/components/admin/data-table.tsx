import type { ReactNode } from 'react';

export type Column<Row> = {
  label: string;
  /** Share of the table's width, in percent. */
  width: number;
  render: (row: Row) => ReactNode;
};

/** The one table of the panel. A section describes its columns, and the first
 * one names the row. */
export function DataTable<Row>({
  columns,
  rows,
  rowKey,
  selected,
}: {
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  selected?: string | null;
}) {
  return (
    <table className="w-full table-fixed text-left text-body-medium text-text-muted">
      <thead className="border-b border-card-border bg-background-element text-label-medium text-text-secondary">
        <tr>
          {columns.map(({ label, width }) => (
            <th key={label} scope="col" className="p-3" style={{ width: `${width}%` }}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {rows.map((row) => {
          const key = rowKey(row);
          return (
            <tr key={key} className={key === selected ? 'bg-background-selected' : undefined}>
              {columns.map(({ label, render }, index) =>
                index === 0 ? (
                  <th key={label} scope="row" className="px-3 py-2.5 font-normal">
                    {render(row)}
                  </th>
                ) : (
                  <td key={label} className="px-3 py-2.5 break-words">
                    {render(row)}
                  </td>
                ),
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
