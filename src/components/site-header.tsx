import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 sm:flex sm:justify-between sm:px-6">
        <Link
          to="/"
          className="flex min-h-11 shrink-0 items-center gap-2.5"
          aria-label="CeoAgent.si home"
        >
          <span className="ca-mark" aria-hidden="true">
            CA
          </span>
          <span className="text-base font-semibold sm:text-lg">CeoAgent.si</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex min-w-0 items-center justify-end gap-2 sm:gap-4"
        >
          <Button asChild variant="ghost" className="hidden min-h-11 px-2 sm:inline-flex sm:px-4">
            <a href="/#how-it-works">How it works</a>
          </Button>
          <Button asChild variant="ghost" className="hidden min-h-11 px-2 md:inline-flex md:px-4">
            <a href="/#sample-memo">Sample memo</a>
          </Button>
          <Button asChild variant="ghost" className="hidden min-h-11 px-2 lg:inline-flex lg:px-4">
            <Link to="/agent-hub">Agent Hub</Link>
          </Button>
          <Button asChild variant="ghost" className="hidden min-h-11 px-2 lg:inline-flex lg:px-4">
            <Link to="/guides">Guides</Link>
          </Button>
          <Button asChild variant="ghost" className="min-h-11 px-2 sm:px-4">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button asChild variant="premium" className="h-11 px-3 sm:px-5">
            <Link to="/try">
              <span className="sm:hidden">Try demo</span>
              <span className="hidden sm:inline">Try the demo</span>
              <ArrowUpRight />
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
