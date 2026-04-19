import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { LandscapePrompt } from "./LandscapePrompt";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  fullscreen?: boolean;
}

export function Layout({
  children,
  hideFooter = false,
  fullscreen = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main
        className={
          fullscreen ? "flex-1 flex flex-col overflow-hidden" : "flex-1"
        }
      >
        {children}
      </main>
      {!hideFooter && <Footer />}
      <LandscapePrompt />
      <Toaster richColors position="top-right" />
    </div>
  );
}
