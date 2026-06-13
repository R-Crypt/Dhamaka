import Providers from "@/components/providers";
import AppHeader from "@/components/layout/app-header";
import BottomNav from "@/components/layout/bottom-nav";
import Sidebar from "@/components/layout/sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <div className="flex flex-col md:flex-row min-h-screen bg-[var(--color-bg)]">
        {/* Left Side: Sidebar for Desktop/Tablet */}
        <Sidebar />

        {/* Right Side: Main Content Panel */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen relative">
          <AppHeader />
          <main
            className="flex-1 pb-[calc(60px+env(safe-area-inset-bottom))] md:pb-0"
          >
            {children}
          </main>
          <BottomNav />
        </div>
      </div>
    </Providers>
  );
}
