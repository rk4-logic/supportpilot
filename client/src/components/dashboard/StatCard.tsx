
import type { StatCardProps } from "../../types";

export default function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className={`rounded-lg p-2.5 ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <h3 className="text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </h3>
        <span className="text-xs font-semibold text-emerald-600">
          {change}
        </span>
      </div>

      <p className="mt-2 text-xs text-slate-500">{description}</p>
    </div>
  );
}