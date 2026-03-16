interface ReputationBadgeProps {
  score: number;
  count: number;
  size?: "sm" | "md";
}

function getLevel(count: number): { label: string; color: string } {
  if (count >= 10) return { label: "Vertrauenswürdig", color: "border-green-300 bg-green-50 text-green-700" };
  if (count >= 3) return { label: "Verifiziert", color: "border-blue-300 bg-blue-50 text-blue-700" };
  return { label: "Neu", color: "border-gray-300 bg-gray-50 text-gray-500" };
}

export default function ReputationBadge({ score, count, size = "sm" }: ReputationBadgeProps) {
  const { label, color } = getLevel(count);

  const sizeClasses = size === "md"
    ? "px-3 py-1 text-sm"
    : "px-2 py-0.5 text-xs";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${color} ${sizeClasses}`}>
      <span>{label}</span>
      {count > 0 && (
        <span className="opacity-70">
          {score.toFixed(1)} ({count})
        </span>
      )}
    </span>
  );
}
