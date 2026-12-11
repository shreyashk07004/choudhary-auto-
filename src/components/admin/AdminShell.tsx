"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CarFront, ExternalLink, Inbox, LayoutDashboard, LogOut, RotateCcw, Settings } from "lucide-react";
import { ConfirmDialog } from "./ConfirmDialog";
import { Logo } from "@/components/layout/Logo";
import { isAdminLoggedIn, resetDemoData, setAdminSession } from "@/lib/store";
import { useEnquiries } from "@/lib/use-store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/cars", label: "Cars", icon: CarFront },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

/** Auth guard + admin chrome. The login page renders without the shell. */
export function AdminGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    const ok = isAdminLoggedIn();
    setAuthed(ok);
    if (!ok && !isLogin) router.replace("/admin/login");
  }, [isLogin, router, pathname]);

  if (isLogin) return <>{children}</>;
  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-soft">
        <p className="label-upper text-muted">Loading…</p>
      </div>
    );
  }
  return <AdminShell>{children}</AdminShell>;
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [resetOpen, setResetOpen] = useState(false);
  const { enquiries } = useEnquiries();
  const newCount = enquiries.filter((e) => e.status === "New").length;
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));

  const logout = () => {
    setAdminSession(false);
    toast.success("Logged out");
    router.replace("/admin/login");
  };

  return (
    <div className="min-h-screen bg-surface-soft">
      {/* Demo banner */}
      <div className="sticky top-0 z-40 bg-surface-dark text-white">
        <div className="flex min-h-10 items-center justify-between gap-sm px-md py-xxs text-caption">
          <span>
            <strong className="font-bold">Demo Mode</strong> · changes are saved in this browser only
          </span>
          <button type="button" onClick={() => setResetOpen(true)} className="tap-area inline-flex shrink-0 items-center gap-xxs py-xs font-bold uppercase tracking-[1px] hover:text-on-dark-soft">
            <RotateCcw className="h-3.5 w-3.5" /> Reset demo data
          </button>
        </div>
      </div>

      <div className="lg:flex">
        {/* Desktop sidebar */}
        <aside className="sticky top-10 hidden h-[calc(100vh-40px)] w-64 shrink-0 flex-col border-r border-hairline bg-canvas lg:flex">
          <div className="flex h-16 items-center border-b border-hairline px-lg">
            <Logo />
          </div>
          <nav className="flex-1 py-md" aria-label="Admin">
            {NAV.map(({ href, label, icon: Icon, exact }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex h-12 items-center gap-sm border-l-2 px-lg text-title-sm transition-colors",
                  isActive(href, exact) ? "border-primary bg-surface-soft text-primary" : "border-transparent text-ink hover:bg-surface-soft",
                )}
              >
                <Icon className="h-5 w-5" /> {label}
                {label === "Enquiries" && newCount > 0 && <span className="ml-auto bg-primary px-xs py-[2px] text-caption font-bold text-white">{newCount}</span>}
              </Link>
            ))}
          </nav>
          <div className="border-t border-hairline py-md">
            <a href="/" target="_blank" rel="noopener noreferrer" className="flex h-12 items-center gap-sm px-lg text-title-sm text-ink hover:bg-surface-soft">
              <ExternalLink className="h-5 w-5" /> View Website
            </a>
            <button type="button" onClick={logout} className="flex h-12 w-full items-center gap-sm px-lg text-title-sm text-ink hover:bg-surface-soft">
              <LogOut className="h-5 w-5" /> Logout
            </button>
          </div>
        </aside>

        {/* Mobile top bar */}
        <div className="flex h-14 items-center justify-between border-b border-hairline bg-canvas px-md lg:hidden">
          <Logo />
          <div className="flex items-center">
            <a href="/" target="_blank" rel="noopener noreferrer" aria-label="View website" className="flex h-11 w-11 items-center justify-center text-ink">
              <ExternalLink className="h-5 w-5" />
            </a>
            <button type="button" onClick={logout} aria-label="Logout" className="flex h-11 w-11 items-center justify-center text-ink">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>

        <main className="min-w-0 flex-1 px-md pb-[96px] pt-lg md:px-lg lg:px-xl lg:pb-xxl lg:pt-xl">{children}</main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-hairline bg-canvas lg:hidden" aria-label="Admin">
        {NAV.map(({ href, label, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            className={cn("relative flex h-16 flex-col items-center justify-center gap-xxs text-[11px] font-bold uppercase tracking-[0.5px]", isActive(href, exact) ? "text-primary" : "text-muted")}
          >
            {isActive(href, exact) && <span className="absolute inset-x-md top-0 h-[2px] bg-primary" />}
            <Icon className="h-5 w-5" />
            {label}
            {label === "Enquiries" && newCount > 0 && (
              <span className="absolute right-[22%] top-xs bg-primary px-[5px] text-[10px] text-white">{newCount}</span>
            )}
          </Link>
        ))}
      </nav>

      <ConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset demo data?"
        description="This restores the original 12 cars and sample enquiries, and resets Settings. Your changes in this browser will be lost."
        confirmLabel="Reset data"
        onConfirm={() => {
          resetDemoData();
          toast.success("Demo data restored");
        }}
      />
    </div>
  );
}

export function AdminPageHeader({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-xl flex flex-col gap-md sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-[28px] font-bold leading-[1.15] md:text-display-md">{title}</h1>
        {description && <p className="mt-xxs text-body-md text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
