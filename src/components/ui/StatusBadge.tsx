interface BadgeProps {
  status: string;
  className?: string;
}

const STYLES: Record<string, string> = {
  aktiv: "border-green-200 bg-green-50 text-green-700",
  aufgehoben: "border-gray-200 bg-gray-100 text-gray-500",
  abgelaufen: "border-red-200 bg-red-50 text-red-600",
};

const LABELS: Record<string, string> = {
  aktiv: "Aktiv",
  aufgehoben: "Aufgehoben",
  abgelaufen: "Abgelaufen",
};

export default function StatusBadge({ status, className = "" }: BadgeProps) {
  const style = STYLES[status] ?? STYLES.aktiv;
  const label = LABELS[status] ?? status;

  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${style} ${className}`}>
      {label}
    </span>
  );
}
