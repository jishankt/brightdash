import { useState } from "react";
import AppSidebar from "./AppSidebar";
import TopBar from "./TopBar";

export default function AppShell({ children, search, onSearch }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(55% 40% at 12% -4%, #BFDBFE 0%, rgba(191,219,254,0) 62%), radial-gradient(45% 34% at 92% 0%, #DBEAFE 0%, rgba(219,234,254,0) 60%), radial-gradient(40% 30% at 70% 96%, #E0F2FE 0%, rgba(224,242,254,0) 60%)",
        }}
      />

      <AppSidebar open={open} onClose={() => setOpen(false)} />

      <div className="lg:pl-[272px]">
        <TopBar onMenu={() => setOpen(true)} search={search} onSearch={onSearch} />
        <main className="mx-auto w-full max-w-[1440px] px-4 pb-20 pt-5 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}