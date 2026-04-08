interface LoadingGridProps {
  count?: number;
  columns?: number;
}

function SkeletonCard() {
  return (
    <div className="product-card">
      <div className="skeleton-pulse h-40 w-full mb-3" />
      <div className="skeleton-pulse h-3 w-3/4 mb-2" />
      <div className="skeleton-pulse h-3 w-1/2 mb-3" />
      <div className="skeleton-pulse h-4 w-1/3 mb-2" />
      <div className="skeleton-pulse h-6 w-2/3 rounded-full" />
    </div>
  );
}

export function LoadingGrid({ count = 6 }: LoadingGridProps) {
  return (
    <div className="card-grid" data-ocid="loading-grid">
      {Array.from({ length: count }, (_, i) => `sk-${i}`).map((id) => (
        <SkeletonCard key={id} />
      ))}
    </div>
  );
}

export function LoadingRow({ count = 3 }: { count?: number }) {
  return (
    <div className="flex gap-4 overflow-hidden" data-ocid="loading-row">
      {Array.from({ length: count }, (_, i) => `skr-${i}`).map((id) => (
        <div key={id} className="flex-1 min-w-0">
          <SkeletonCard />
        </div>
      ))}
    </div>
  );
}
