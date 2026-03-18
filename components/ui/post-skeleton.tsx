export function PostSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden p-4 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-muted" />
        <div className="space-y-2">
          <div className="w-32 h-4 bg-muted rounded" />
          <div className="w-24 h-3 bg-muted rounded" />
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="w-3/4 h-5 bg-muted rounded" />
        <div className="w-full h-4 bg-muted rounded" />
        <div className="w-5/6 h-4 bg-muted rounded" />
      </div>
      
      <div className="w-full h-48 bg-muted rounded-lg mb-4" />
      
      <div className="flex justify-between pt-4 border-t border-border">
        <div className="w-16 h-4 bg-muted rounded" />
        <div className="w-16 h-4 bg-muted rounded" />
        <div className="w-16 h-4 bg-muted rounded" />
      </div>
      
      <div className="flex gap-2 mt-4">
        <div className="flex-1 h-9 bg-muted rounded-lg" />
        <div className="flex-1 h-9 bg-muted rounded-lg" />
        <div className="flex-1 h-9 bg-muted rounded-lg" />
      </div>
    </div>
  );
}
