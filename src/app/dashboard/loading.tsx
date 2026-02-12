import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen flex-col gap-6 p-6">
      <Skeleton className="h-14 w-full max-w-6xl" />
      <div className="mx-auto flex max-w-6xl gap-8">
        <div className="w-64 space-y-4">
          <Skeleton className="size-24 rounded-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
        <Skeleton className="h-[400px] flex-1 rounded-lg" />
      </div>
    </div>
  );
}
