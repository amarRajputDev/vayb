"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeSwitcher } from "@/components/theme-switcher";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import {
  Search,
  PlusCircle,
  Sparkles,
  Flame,
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
  Dot,
  Compass,
  Bell,
  MessageSquare,
  Home as HomeIcon,
  Users,
  Settings,
  User,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { SidebarNav } from "@/components/navigation/sidebar";

/* ---------- Mock data (swap later with real DB) ---------- */

const MOCK_USER = {
  name: "Aarav Sharma",
  username: "aarav.vibes",
  mood: "✨ Syncing vibes with my theme",
};

const MOCK_POSTS = [
  {
    id: "1",
    author: { name: "Kiara", username: "kiara.codes" },
    createdAt: "1m ago",
    text: "2AM code + new mood theme + lofi playlist = peak Vayb.",
    tags: ["#buildinpublic", "#theme", "#nightmode"],
    vibe: "Love",
  },
  {
    id: "2",
    author: { name: "Rohan", username: "rohan.travel" },
    createdAt: "15m ago",
    text: "If my background is Goa colors, I *have* to book Goa right?",
    tags: ["#Goa", "#wander"],
    vibe: "Chaos",
  },
  {
    id: "3",
    author: { name: "Mia", username: "mia.lofi" },
    createdAt: "42m ago",
    text: "Switched to Calm Lagoon and my anxiety dropped 20% instantly.",
    tags: ["#calm", "#lofi"],
    vibe: "Calm",
  },
];

/* ---------- Aceternity-style sidebar nav ---------- */



/* ---------- Post card ---------- */

function PostCard({ post }: { post: (typeof MOCK_POSTS)[number] }) {
  const [liked, setLiked] = useState(false);

  return (
    <Card
      className="relative overflow-hidden border border-[hsl(var(--border))] bg-[hsla(var(--card),0.96)] 
                 backdrop-blur-xl shadow-[var(--shadow)]"
    >
      {/* top accent bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--gradient-start),var(--gradient-mid),var(--gradient-end))]" />
      {/* soft inner highlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.35),transparent_60%),radial-gradient(circle_at_100%_100%,rgba(255,255,255,0.25),transparent_60%)]" />

      <CardContent className="relative p-4">
        {/* header */}
        <div className="mb-2 flex items-start gap-3">
          <Avatar className="h-9 w-9 ring-2 ring-[hsl(var(--accent))]/60">
            <AvatarFallback className="text-[11px]">
              {post.author.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-x-1 text-xs">
              <span className="font-semibold text-[hsl(var(--text-heading))]">
                {post.author.name}
              </span>
              <span className="text-[11px] text-[hsl(var(--text-muted))]">
                @{post.author.username}
              </span>
              <Dot className="h-3 w-3 text-[hsl(var(--text-soft))]" />
              <span className="text-[10px] text-[hsl(var(--text-soft))]">
                {post.createdAt}
              </span>
            </div>

            {post.vibe && (
              <Badge
                variant="outline"
                className="mt-1 rounded-full border-[hsl(var(--primary))]/40 bg-[hsl(var(--primary))/0.08] 
                           px-2 py-[2px] text-[10px] text-[hsl(var(--primary))]"
              >
                {post.vibe}
              </Badge>
            )}
          </div>
        </div>

        {/* content */}
        <p className="ml-12 text-sm leading-snug text-[hsl(var(--text-body))]">
          {post.text}
        </p>

        {post.tags?.length ? (
          <div className="ml-12 mt-2 flex flex-wrap gap-1.5 text-[11px] text-[hsl(var(--accent))]">
            {post.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        ) : null}

        {/* actions */}
        <div className="ml-12 mt-3 flex items-center gap-5 text-[11px] text-[hsl(var(--text-soft))]">
          <button
            onClick={() => setLiked((p) => !p)}
            className="flex items-center gap-1 hover:text-[hsl(var(--primary))] transition-colors"
          >
            <Heart
              className={`h-4 w-4 transition-transform ${
                liked
                  ? "text-[hsl(var(--primary))] fill-[hsl(var(--primary))] scale-110"
                  : ""
              }`}
            />
          </button>

          <button className="hover:text-[hsl(var(--primary))] transition-colors">
            <MessageCircle className="h-4 w-4" />
          </button>

          <button className="hover:text-[hsl(var(--primary))] transition-colors">
            <Repeat2 className="h-4 w-4" />
          </button>

          <button className="hover:text-[hsl(var(--primary))] transition-colors">
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ---------- Home feed ---------- */

export default function HomePage() {
  const user = useMemo(() => MOCK_USER, []);

  return (
    <div className="relative min-h-screen overflow-hidden text-foreground">
      {/* 🟣 MAIN BACKGROUND – uses per-theme gradient tokens */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[hsl(var(--background))]" />
      <div
        className="
          pointer-events-none fixed inset-0 -z-10
          bg-[radial-gradient(circle_at_0%_0%,var(--gradient-start),transparent_60%),
               radial-gradient(circle_at_100%_0%,var(--gradient-mid),transparent_60%),
               radial-gradient(circle_at_50%_100%,var(--gradient-end),transparent_65%)]
        "
      />
      <div className="pointer-events-none fixed inset-0 -z-5 bg-[linear-gradient(to_bottom,rgba(15,23,42,0.05),rgba(15,23,42,0.18))]" />

      {/* TOP BAR */}
      <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))]/60 bg-[hsl(var(--background))/0.8] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3 md:px-4">
          {/* logo */}
          <div className="flex items-center gap-2">
            <div className="relative h-9 w-9">
              <div className="absolute inset-0 rounded-2xl bg-[conic-gradient(from_180deg_at_50%_50%,var(--gradient-start),var(--gradient-mid),var(--gradient-end),var(--gradient-start))] blur-[3px]" />
              <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-[hsl(var(--background))] text-xs font-bold shadow-[var(--shadow-strong)]">
                V
              </div>
            </div>
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-semibold text-[hsl(var(--text-heading))]">
                Vayb
              </span>
              <span className="text-[11px] text-[hsl(var(--text-soft))]">
                Your mood, your colors.
              </span>
            </div>
          </div>

          {/* search */}
          <div className="hidden flex-1 items-center justify-center md:flex">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[hsl(var(--text-soft))]" />
              <Input
                className="h-9 w-full rounded-full border border-[hsl(var(--border))] 
                           bg-[hsl(var(--background))/0.8] pl-9 text-xs
                           shadow-[0_0_0_1px_rgba(148,163,184,0.3)]
                           placeholder:text-[hsl(var(--text-soft))]"
                placeholder="Search people, moods, or moments…"
              />
            </div>
          </div>

          {/* actions + theme popup */}
          <div className="flex items-center gap-1.5 md:gap-2">
            <Button
              size="sm"
              className="hidden rounded-full bg-[hsl(var(--primary))] text-xs text-[hsl(var(--primary-foreground))] shadow-[var(--shadow-strong)] md:inline-flex"
            >
              <PlusCircle className="mr-1.5 h-4 w-4" />
              New vibe
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-9 w-9 rounded-full bg-[hsl(var(--background))/0.85]"
            >
              <MessageSquare className="h-4 w-4 text-[hsl(var(--text-muted))]" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-9 w-9 rounded-full bg-[hsl(var(--background))/0.85]"
            >
              <Bell className="h-4 w-4 text-[hsl(var(--text-muted))]" />
            </Button>

            {/* 🌈 Mood & theme popup trigger */}
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* MAIN GRID: [aceternity nav] [profile sidebar] [feed] */}
      <main className="mx-auto flex max-w-6xl gap-3 md:gap-4 px-3 py-4 md:px-4">
        {/* Aceternity-style nav */}
        <SidebarNav />

        {/* LEFT SIDEBAR (profile + moods) */}
        <aside className="hidden w-[240px] shrink-0 flex-col gap-3 md:flex">
          <Card
            className="relative overflow-hidden border border-[hsl(var(--border))] 
                       bg-[hsl(var(--background))/0.88] backdrop-blur-xl shadow-[var(--shadow)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--gradient-start),var(--gradient-mid))]" />
            <CardContent className="relative p-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 ring-2 ring-[hsl(var(--primary))]/60">
                  <AvatarFallback>
                    {user.name[0]}
                    {user.name.split(" ")[1]?.[0] ?? ""}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-[hsl(var(--text-heading))] leading-tight">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-[hsl(var(--text-soft))]">
                    @{user.username}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-[hsl(var(--text-muted))]">
                {user.mood}
              </p>

              <div className="mt-3 flex items-center justify-between text-[11px] text-[hsl(var(--text-soft))]">
                <div>
                  <p>Following</p>
                  <p className="font-semibold text-[hsl(var(--text-heading))]">
                    321
                  </p>
                </div>
                <div>
                  <p>Followers</p>
                  <p className="font-semibold text-[hsl(var(--text-heading))]">
                    1,203
                  </p>
                </div>
                <div>
                  <p>Streak</p>
                  <p className="font-semibold text-[hsl(var(--text-heading))]">
                    7 days 🔥
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            className="relative overflow-hidden border border-[hsl(var(--border))] 
                       bg-[hsl(var(--background))/0.9] backdrop-blur-xl shadow-[var(--shadow)]"
          >
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm text-[hsl(var(--text-heading))]">
                <Compass className="h-4 w-4 text-[hsl(var(--primary))]" />
                Moods & tags
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5 text-[11px]">
              {[
                "#love",
                "#friendship",
                "#calm",
                "#chill",
                "#broken",
                "#chaos",
                "#focus",
                "#cozy",
                "#gamer",
                "#minimal",
              ].map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="rounded-full border-[hsl(var(--border))] bg-[hsl(var(--background))/0.92] px-2 py-[3px] text-[hsl(var(--text-muted))]"
                >
                  {tag}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </aside>

        {/* CENTER FEED */}
        <section className="flex min-h-[70vh] flex-1 flex-col gap-3 md:gap-4">
          {/* composer */}
          <Card
            className="relative overflow-hidden border border-[hsl(var(--border))] 
                       bg-[hsl(var(--background))/0.9] backdrop-blur-xl shadow-[var(--shadow-strong)]"
          >
            <div className="pointer-events-none absolute inset-x-[-25%] top-[-40%] h-40 bg-[radial-gradient(circle,var(--gradient-start),transparent_60%)]" />
            <CardContent className="relative p-4">
              <div className="flex items-start gap-3">
                <Avatar className="mt-0.5 h-9 w-9 ring-2 ring-[hsl(var(--accent))]/65">
                  <AvatarFallback className="text-[11px]">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-3">
                  <Input
                    className="h-11 rounded-2xl border border-[hsl(var(--border))] 
                               bg-[hsl(var(--background))/0.95] text-xs 
                               placeholder:text-[hsl(var(--text-soft))]"
                    placeholder="Drop your vibe, story, or chaos of the day…"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full bg-[hsl(var(--background))/0.92]"
                      >
                        <Sparkles className="h-4 w-4 text-[hsl(var(--accent))]" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full bg-[hsl(var(--background))/0.92]"
                      >
                        <Flame className="h-4 w-4 text-[hsl(var(--primary))]" />
                      </Button>
                    </div>
                    <Button className="rounded-full px-5 text-xs bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-[var(--shadow-strong)]">
                      Post vibe
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* feed */}
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-3 md:gap-4 pb-10">
              {MOCK_POSTS.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </ScrollArea>
        </section>
      </main>
    </div>
  );
}
