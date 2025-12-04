// components/theme-switcher.tsx
"use client";

import { THEMES } from "@/lib/themes";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Palette } from "lucide-react";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const active = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <Dialog>
      {/* Trigger button (top bar) */}
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full text-xs flex items-center gap-1.5 bg-background/70 border-border/60"
        >
          <Palette className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Mood: {active.label}</span>
          <span className="sm:hidden">{active.emoji}</span>
        </Button>
      </DialogTrigger>

      {/* Popup content */}
      <DialogContent className="max-w-xl border-border/70 bg-background/95 backdrop-blur-xl">
        <DialogHeader className="mb-2">
          <DialogTitle className="flex items-center gap-2 text-sm">
            <Palette className="h-4 w-4 text-primary" />
            Pick your mood & theme
          </DialogTitle>
          <DialogDescription className="text-xs">
            Change how Vayb feels to match your mood or personality right now.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {THEMES.map((t) => {
            const isActive = t.id === theme;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className="text-left group"
              >
                <Card
                  className={cn(
                    "h-full w-full p-3 rounded-2xl border border-border/60 bg-card/80 backdrop-blur-md transition-all",
                    "hover:border-primary/70 hover:shadow-[0_12px_35px_rgba(15,23,42,0.22)]",
                    isActive &&
                      "border-primary shadow-[0_10px_30px_rgba(15,23,42,0.3)]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{t.emoji}</span>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold">
                          {t.label}
                        </span>
                        <span className="text-[10px] text-muted-foreground line-clamp-2">
                          {t.description}
                        </span>
                      </div>
                    </div>
                    {isActive && (
                      <span className="rounded-full bg-primary/10 px-2 py-[2px] text-[9px] text-primary">
                        Active
                      </span>
                    )}
                  </div>

                  {/* Gradient preview using theme tokens */}
                  <div className="h-8 w-full rounded-xl overflow-hidden bg-[linear-gradient(135deg,hsl(var(--primary)),hsl(var(--accent)),hsl(var(--secondary)))] opacity-80 group-hover:opacity-100 transition-opacity" />
                </Card>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
