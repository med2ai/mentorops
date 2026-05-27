"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  Command,
  GraduationCap,
  Home,
  Languages,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  Users,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { allStudents } from "@/data/mock";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/students", label: "Students", icon: Users },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/attendance", label: "Attendance", icon: CheckCircle2 },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/study-plans", label: "Study Plans", icon: GraduationCap },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [rtl]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const activeLabel = useMemo(() => nav.find((item) => item.href === pathname)?.label ?? "Dashboard", [pathname]);

  return (
    <div className="min-h-screen">
      <aside
        className={cn(
          "fixed inset-y-0 z-40 hidden border-r bg-card/95 backdrop-blur lg:block",
          collapsed ? "w-20" : "w-72"
        )}
      >
        <SidebarContent collapsed={collapsed} pathname={pathname} />
        <button
          aria-label="Collapse sidebar"
          className="absolute -right-3 top-8 rounded-full border bg-card p-1 text-muted-foreground shadow-sm"
          onClick={() => setCollapsed((value) => !value)}
        >
          <Menu size={16} />
        </button>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-slate-950/40" onClick={() => setMobileOpen(false)} aria-label="Close menu" />
            <motion.aside
              className="relative h-full w-80 max-w-[86vw] border-r bg-card"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
            >
              <SidebarContent collapsed={false} pathname={pathname} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={cn("transition-all", collapsed ? "lg:pl-20" : "lg:pl-72")}>
        <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 md:px-6">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu size={18} />
            </Button>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground">Academic mission control</p>
              <h1 className="truncate font-heading text-lg font-semibold">{activeLabel}</h1>
            </div>
            <button
              className="hidden h-10 min-w-80 items-center gap-2 rounded-md border bg-card px-3 text-left text-sm text-muted-foreground md:flex"
              onClick={() => setCommandOpen(true)}
            >
              <Search size={16} />
              Global search, quick actions
              <span className="ml-auto rounded border px-1.5 py-0.5 text-[10px]">⌘K</span>
            </button>
            <Button variant="ghost" size="icon" onClick={() => setRtl((value) => !value)} title="Toggle RTL">
              <Languages size={18} />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setDark((value) => !value)} title="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
          </div>
        </header>
        <main className="px-4 py-6 md:px-6">{children}</main>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}

function SidebarContent({ collapsed, pathname }: { collapsed: boolean; pathname: string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b px-5">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground">
          <Home size={18} />
        </div>
        {!collapsed && (
          <div>
            <p className="font-heading text-sm font-semibold">MentorOps</p>
            <p className="text-xs text-muted-foreground">Consultant workspace</p>
          </div>
        )}
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition",
                active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                collapsed && "justify-center px-0"
              )}
            >
              <Icon size={18} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
      {!collapsed && (
        <div className="m-3 rounded-lg border bg-accent/60 p-4">
          <p className="font-heading text-sm font-semibold">Today focus</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">3 high-priority follow-ups and 10 scheduled mentoring blocks.</p>
        </div>
      )}
    </div>
  );
}

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 grid place-items-start justify-center bg-slate-950/40 px-4 pt-24" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="w-full max-w-2xl rounded-lg border bg-card shadow-soft" initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }}>
            <div className="flex items-center gap-2 border-b p-3">
              <Command size={18} className="text-muted-foreground" />
              <Input autoFocus placeholder="Search students, actions, sessions..." className="border-0 bg-transparent focus:ring-0" />
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X size={18} />
              </Button>
            </div>
            <div className="max-h-96 overflow-auto p-2">
              {["Add student", "New session", "Mark attendance", "Open calendar", ...allStudents.slice(0, 5).map((s) => s.name)].map((item) => (
                <button key={item} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted" onClick={onClose}>
                  <Search size={15} className="text-muted-foreground" />
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
