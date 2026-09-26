import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Bell, CalendarDays, ChevronDown, CircleHelp, ClipboardList, CloudSun, Command, Leaf, LayoutDashboard, Menu, ScanLine, ShieldCheck, Sprout, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const primaryNavigation = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/scan", label: "Scan a crop", icon: ScanLine },
  { to: "/history", label: "Scan history", icon: ClipboardList },
  { to: "/recommendations", label: "Field guide", icon: Sprout },
  { to: "/environment", label: "Environment", icon: CloudSun },
] as const;
const mobileNavigation = [primaryNavigation[0], primaryNavigation[1], primaryNavigation[2], primaryNavigation[4]];

export function AgriShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-border bg-sidebar px-5 py-6 lg:flex">
        <Link to="/" className="mb-10 flex items-center gap-3 px-2" aria-label="AgriVision AI home">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Leaf className="size-5" /></span>
          <span className="min-w-0"><span className="block font-display text-sm font-extrabold">AgriVision <span className="text-primary">AI</span></span><span className="mt-0.5 block text-[10px] font-medium text-muted-foreground">CROP HEALTH, IN FOCUS</span></span>
        </Link>
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Field workspace</p>
        <nav className="flex flex-col gap-1" aria-label="Main navigation">
          {primaryNavigation.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className={cn("flex min-h-11 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors hover:bg-accent/70", pathname === to || (to === "/history" && pathname.startsWith("/results/")) ? "bg-accent text-primary" : "text-muted-foreground")}>
              <Icon className="size-[17px]" strokeWidth={1.8} />{label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 border-t border-border pt-5">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Your account</p>
          <Link to="/profile" className={cn("flex min-h-11 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors hover:bg-accent/70", pathname === "/profile" ? "bg-accent text-primary" : "text-muted-foreground")}><UserRound className="size-[17px]" strokeWidth={1.8} />Farmer profile</Link>
        </div>
        <div className="mt-auto">
          <div className="mb-4 rounded-lg border border-border bg-card px-3 py-3">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold"><span className="size-2 rounded-full bg-warning" />Field conditions</div>
            <p className="text-[11px] text-muted-foreground">Moderate risk · Monitoring advised</p>
            <Link to="/environment" className="mt-2 inline-block text-[11px] font-semibold text-primary">View environment <span aria-hidden="true">→</span></Link>
          </div>
          <div className="flex items-center gap-2 px-3 text-[10px] leading-relaxed text-muted-foreground"><ShieldCheck className="size-4 shrink-0" />Your crop data stays in this demo on this device.</div>
        </div>
      </aside>

      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-border/80 bg-background/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">
          <Link to="/" className="flex items-center gap-2.5 lg:hidden"><span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><Leaf className="size-5" /></span><span className="font-display text-sm font-extrabold">AgriVision <span className="text-primary">AI</span></span></Link>
          <div className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex"><CalendarDays className="size-4" /><span>Friday, September 26</span><span className="mx-1 text-border">/</span><span>Field workspace</span></div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-warning/30 bg-warning-soft px-2.5 py-1 text-[10px] font-semibold text-warning sm:inline-flex">Prototype / Demo Mode</span>
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative"><Bell className="size-[18px]" /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-warning" /></Button>
            <Link to="/profile" className="ml-1 flex items-center gap-2 rounded-full pl-1.5 pr-1"><span className="grid size-8 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">AM</span><ChevronDown className="hidden size-3 text-muted-foreground sm:block" /></Link>
            <Button variant="ghost" size="icon" aria-label="Open navigation menu" className="lg:hidden" onClick={() => setMenuOpen((current) => !current)}>{menuOpen ? <X /> : <Menu />}</Button>
          </div>
        </header>
        {menuOpen && <nav className="absolute inset-x-0 top-[68px] z-30 border-b border-border bg-background p-3 shadow-lg lg:hidden" aria-label="Mobile navigation">{[...primaryNavigation, { to: "/profile", label: "Farmer profile", icon: UserRound }].map(({ to, label, icon: Icon }) => <Link key={to} to={to} onClick={() => setMenuOpen(false)} className={cn("flex min-h-12 items-center gap-3 rounded-md px-3 text-sm", pathname === to ? "bg-accent text-primary" : "text-muted-foreground")}><Icon className="size-4" />{label}</Link>)}</nav>}
        <main className="mx-auto min-h-[calc(100vh-68px)] max-w-[1440px] px-4 pb-24 pt-7 sm:px-7 sm:pt-9 lg:px-10 lg:pb-10"><Outlet /></main>
        <footer className="hidden border-t border-border/70 px-10 py-4 text-center text-[11px] text-muted-foreground lg:block">AI-assisted decision support — not a replacement for agricultural experts.</footer>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-background/95 px-1 pb-[env(safe-area-inset-bottom)] pt-1.5 backdrop-blur-md lg:hidden" aria-label="Mobile navigation">
        {mobileNavigation.map(({ to, label, icon: Icon }) => <Link key={to} to={to} className={cn("flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-medium", pathname === to ? "text-primary" : "text-muted-foreground")}><Icon className="size-[18px]" strokeWidth={pathname === to ? 2.2 : 1.8} />{label}</Link>)}
      </nav>
    </div>
  );
}

export function LandingShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="min-h-screen bg-background text-foreground">
    <header className="relative z-20 mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-9">
      <Link to="/" className="flex items-center gap-2.5"><span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Leaf className="size-5" /></span><span className="font-display text-sm font-extrabold">AgriVision <span className="text-primary">AI</span></span></Link>
      <nav className="hidden items-center gap-8 text-[13px] font-medium text-muted-foreground md:flex"><Link to="/#why" className="hover:text-foreground">Why AgriVision</Link><Link to="/#process" className="hover:text-foreground">How it works</Link><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></nav>
      <div className="hidden items-center gap-3 sm:flex"><Button asChild variant="ghost" size="sm"><Link to="/dashboard">Explore dashboard</Link></Button><Button asChild size="sm"><Link to="/scan"><ScanLine className="size-4" />Start a scan</Link></Button></div>
      <Button variant="ghost" size="icon" aria-label="Open navigation" className="sm:hidden" onClick={() => setMenuOpen((current) => !current)}>{menuOpen ? <X /> : <Menu />}</Button>
      {menuOpen && <div className="absolute inset-x-4 top-[68px] grid gap-1 rounded-lg border border-border bg-card p-3 shadow-lg sm:hidden"><Link to="/dashboard" onClick={() => setMenuOpen(false)} className="rounded-md p-3 text-sm">Explore dashboard</Link><Link to="/scan" onClick={() => setMenuOpen(false)} className="rounded-md bg-primary p-3 text-sm font-semibold text-primary-foreground">Start a crop scan</Link></div>}
    </header>
    {children}
  </div>;
}

export function BrandMark() { return <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><Leaf className="size-[18px]" /></span>; }