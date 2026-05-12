// src/components/WeatherSkeleton.tsx
export const WeatherSkeleton = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <header className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="h-8 w-32 bg-white/10 rounded-lg"></div>
        <div className="h-12 w-full md:w-96 bg-white/10 rounded-2xl"></div>
      </header>

      {/* Bento Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Card Skeleton */}
        <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 min-h-75 flex flex-col justify-between">
          <div>
            <div className="h-4 w-32 bg-white/10 rounded-sm mb-4"></div>
            <div className="h-16 w-64 bg-white/10 rounded-xl mb-4"></div>
            <div className="h-10 w-24 bg-white/10 rounded-lg"></div>
          </div>
          <div className="self-end h-32 w-32 bg-white/10 rounded-full"></div>
        </div>

        {/* Info Cards Skeletons */}
        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 h-35">
            <div className="h-4 w-24 bg-white/10 rounded-sm mb-4"></div>
            <div className="h-10 w-16 bg-white/10 rounded-lg"></div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 h-35">
            <div className="h-4 w-32 bg-white/10 rounded-sm mb-4"></div>
            <div className="h-10 w-20 bg-white/10 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
