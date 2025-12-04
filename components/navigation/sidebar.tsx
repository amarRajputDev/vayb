"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

import {
  Home as HomeIcon,
  Compass,
  Users,
  MessageSquare,
  Settings,
} from "lucide-react";

export function SidebarNav() {
  const pathname = usePathname();

  const navItems = [
    {
      id: "home",
      label: "Home",
      href: "/home",
      icon: HomeIcon,
    },
    {
      id: "explore",
      label: "Explore",
      href: "/explore",
      icon: Compass,
    },
    {
      id: "circles",
      label: "Circles",
      href: "/circles",
      icon: Users,
    },
    {
      id: "inbox",
      label: "Inbox",
      href: "/inbox",
      icon: MessageSquare,
    },
  ];

  return (
    <nav
      className={cn(
        "sticky top-[4.5rem] hidden md:flex",
        "h-[520px] w-16 shrink-0 flex-col",
        "items-center justify-between",
        "rounded-3xl border border-[hsl(var(--border))]/70",
        "bg-[hsl(var(--background))/0.86] backdrop-blur-2xl",
        "shadow-[var(--shadow-strong)] px-2 py-3"
      )}
    >
      {/* top icons */}
      <div className="flex flex-col items-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/home" && pathname.startsWith(item.href));

          return (
            <Link key={item.id} href={item.href} className="group w-full">
              <div
                className={cn(
                  "relative mx-auto flex h-10 w-10 items-center justify-center rounded-2xl",
                  "text-[hsl(var(--text-soft))] transition-all",
                  "hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--background))/0.9]",
                  isActive &&
                    "bg-[hsl(var(--primary))/0.18] text-[hsl(var(--primary))] shadow-[var(--glow)]"
                )}
              >
                {/* left pill indicator */}
                <span
                  className={cn(
                    "absolute left-0 h-6 w-1 rounded-full",
                    "bg-[linear-gradient(to_bottom,var(--gradient-start),var(--gradient-mid))]",
                    "opacity-0 transition-opacity",
                    isActive && "opacity-100"
                  )}
                />
                <Icon className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* settings icon at bottom */}
      <button
        type="button"
        className="relative flex h-10 w-10 items-center justify-center rounded-2xl text-[hsl(var(--text-soft))] transition-all hover:bg-[hsl(var(--background))/0.9] hover:text-[hsl(var(--primary))]"
      >
        <Settings className="h-4 w-4" />
      </button>
    </nav>
  );
}
