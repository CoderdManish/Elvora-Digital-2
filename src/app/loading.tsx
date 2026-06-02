export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-accent/20 border-t-accent animate-spin" />
        <div className="font-syne text-sm font-semibold text-text-3 tracking-widest uppercase">
          Loading
        </div>
      </div>
    </div>
  );
}
