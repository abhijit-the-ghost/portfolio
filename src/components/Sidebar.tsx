'use client';

export default function Sidebar() {
  return (
    <>
      {/* Desktop sidebar — thin transparent strip on the left edge, no navlinks */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[60px] items-center justify-center min-h-screen px-4">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-0.5 h-[70vh] bg-border/40 rounded-full" />
        </div>
      </aside>

      {/* Theme switcher lives in the top-right corner of the window (layout.tsx) */}
    </>
  );
}
