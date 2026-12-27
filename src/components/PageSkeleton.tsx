export default function PageSkeleton() {
  return (
    <div
      className="min-h-[70vh] w-full bg-white"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading page content"
    >
      {/* Banner & Breadcrumb Skeleton */}
      <div className="pt-24 sm:pt-28 pb-5 bg-slate-50/80 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 animate-pulse">
            <div className="h-3.5 w-14 rounded-md bg-slate-200" />
            <div className="h-3 w-2 rounded bg-slate-200" />
            <div className="h-3.5 w-28 rounded-md bg-slate-300/80" />
          </div>
        </div>
      </div>

      {/* Hero Title + Summary Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12 animate-pulse">
        <div className="max-w-2xl space-y-4">
          <div className="h-3.5 w-32 rounded-full bg-slate-200" />
          <div className="h-10 sm:h-12 w-full max-w-xl rounded-2xl bg-slate-200" />
          <div className="h-10 sm:h-12 w-3/4 rounded-2xl bg-slate-200/80" />
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full rounded-lg bg-slate-100" />
            <div className="h-4 w-5/6 rounded-lg bg-slate-100" />
          </div>
        </div>

        {/* Content Card Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 space-y-4"
            >
              <div className="h-40 w-full rounded-2xl bg-slate-200/80" />
              <div className="h-4 w-24 rounded-full bg-slate-200" />
              <div className="h-6 w-4/5 rounded-xl bg-slate-200" />
              <div className="space-y-2">
                <div className="h-3.5 w-full rounded bg-slate-200/70" />
                <div className="h-3.5 w-2/3 rounded bg-slate-200/70" />
              </div>
              <div className="h-9 w-32 rounded-full bg-slate-200/90 mt-2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
