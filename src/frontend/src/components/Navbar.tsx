import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Music, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Instruments", to: "/instruments" },
  { label: "Lessons", to: "/lessons" },
  { label: "Practice", to: "/practice" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [currentPath]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full bg-card border-b border-border transition-smooth",
          scrolled && "shadow-subtle",
        )}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="navbar.logo.link"
          >
            <div className="w-8 h-8 rounded-lg gradient-primary-bg flex items-center justify-center shadow-subtle">
              <Music className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-foreground">
              Helium<span className="text-gradient-accent ml-0.5">Dock</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors-fast",
                  currentPath === link.to
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
                data-ocid={`navbar.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="text-muted-foreground hover:text-foreground"
              data-ocid="navbar.theme.toggle"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-muted-foreground hover:text-foreground"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              data-ocid="navbar.hamburger.button"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {drawerOpen && (
        // biome-ignore lint/a11y/useKeyWithClickEvents: overlay backdrop dismiss
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden animate-fade-in"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          "fixed top-0 right-0 h-full w-72 z-50 bg-card border-l border-border shadow-elevated",
          "flex flex-col p-6 transition-smooth transform md:hidden",
          drawerOpen ? "translate-x-0 animate-slide-left" : "translate-x-full",
        )}
        data-ocid="navbar.mobile.drawer"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md gradient-primary-bg flex items-center justify-center">
              <Music className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-base text-foreground">
              Helium Dock
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            className="text-muted-foreground"
            data-ocid="navbar.mobile.close_button"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "px-4 py-3 text-sm font-medium rounded-lg transition-colors-fast",
                currentPath === link.to
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
              )}
              data-ocid={`navbar.mobile.${link.label.toLowerCase()}.link`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
