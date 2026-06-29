export function SkeletonCard() {
  return (
    <div className="tbp-card p-5 animate-pulse">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-[#1E2D4A]" />
        <div className="flex-1 space-y-2">
          <div className="h-3 bg-[#1E2D4A] rounded w-2/3" />
          <div className="h-2 bg-[#1E2D4A] rounded w-1/2" />
          <div className="h-2 bg-[#1E2D4A] rounded w-1/3" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="tbp-card overflow-hidden animate-pulse">
      <div className="p-4 space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="h-3 bg-[#1E2D4A] rounded flex-1" />
            <div className="h-3 bg-[#1E2D4A] rounded w-20" />
            <div className="h-3 bg-[#1E2D4A] rounded w-24" />
            <div className="h-3 bg-[#1E2D4A] rounded w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonKPIGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 mb-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="tbp-card p-4 animate-pulse">
          <div className="flex justify-between mb-3">
            <div className="w-8 h-8 rounded-md bg-[#1E2D4A]" />
            <div className="w-12 h-4 bg-[#1E2D4A] rounded" />
          </div>
          <div className="h-6 bg-[#1E2D4A] rounded w-12 mb-1" />
          <div className="h-3 bg-[#1E2D4A] rounded w-20" />
          <div className="h-2 bg-[#1E2D4A] rounded w-14 mt-1" />
        </div>
      ))}
    </div>
  );
}
