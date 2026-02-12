import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileLoading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 md:flex-row">
      <div className="w-full shrink-0 md:w-64 md:pr-6">
        <Skeleton className="size-24 rounded-full" />
        <Skeleton className="mt-4 h-8 w-3/4" />
        <Skeleton className="mt-2 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-full" />
      </div>
      <Skeleton className="h-[400px] flex-1 rounded-lg" />
    </div>
  );
}
