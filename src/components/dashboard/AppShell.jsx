import { useState } from "react";
import AppSidebar from "./AppSidebar";
import TopBar from "./TopBar";
import { SearchProvider } from "./search-context";

export default function AppShell({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <SearchProvider>
      <div className="relative min-h-screen">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(50% 38% at 8% -2%, #EDE9FF 0%, rgba(237,233,255,0) 60%), radial-gradient(42% 30% at 96% 0%, #FFE3EC 0%, rgba(255,227,236,0) 58%)",
          }}
        />
        <AppSidebar open={open} onClose={() => setOpen(false)} />
        <div className="lg:pl-[272px]">
          <TopBar title={title} onMenu={() => setOpen(true)} />
          <main className="mx-auto w-full max-w-[1440px] px-4 pb-20 pt-5 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </SearchProvider>
  );
}