"use client";

export default function ProductCardSkeleton() {
  return (
    <div className="flex flex-col rounded-3xl border border-royal-gold/20 bg-white p-4 shadow-sm animate-pulse">
      <div className="h-48 w-full rounded-2xl bg-gray-200/80 mb-4" />
      <div className="h-5 w-3/4 rounded-lg bg-gray-200/80 mb-2" />
      <div className="h-3 w-1/2 rounded bg-gray-100 mb-4" />
      <div className="mt-auto flex items-center justify-between pt-2">
        <div className="h-6 w-20 rounded bg-gray-200/80" />
        <div className="h-9 w-24 rounded-full bg-gray-200/80" />
      </div>
    </div>
  );
}

