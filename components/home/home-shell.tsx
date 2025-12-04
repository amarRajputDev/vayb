// components/home/home-shell.tsx
"use client";

import { useMemo } from "react";
import { ThemeSwitcher } from "@/components/theme-switcher";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import {
  Bell,
  MessageCircle,
  PlusCircle,
  Search,
  Sparkles,
  User,
  Compass,
  Flame,
} from "lucide-react";
import { PostCard } from "../post-card";

type CurrentUser = {
  name: string;
  username: string;
  avatarUrl?: string;
  mood?: string;
};

const MOCK_USER: CurrentUser = {
  name: "Aarav Sharma",
  username: "aarav.vibes",
  mood: "Feeling ✨ chaotic good",
};

const MOCK_POSTS = [
  {
    id: "1",
    author: {
      name: "Kiara",
      username: "kiara.codes",
      avatar: "",
    },
    createdAt: "2m ago",
    text: "Building a new Vayb layout at 2AM because caffeine > sleep ☕✨",
    tags: ["#buildinpublic", "#GenZ", "#Vayb"],
    vibe: "Neon Vayb",
  },
  {
    id: "2",
    author: {
      name: "Rohan",
      username: "rohan.travel",
      avatar: "",
    },
    createdAt: "15m ago",
    text: "Solo trip to Goa booked. If I disappear, I’m at a beach cafe with bad WiFi and good coffee.",
    tags: ["#wanderlust", "#Goa", "#maincharacter"],
    vibe: "Pastel Dream",
  },
  {
    id: "3",
    author: {
      name: "Mia",
      username: "mia.lofi",
      avatar: "",
    },
    createdAt: "45m ago",
    text: "New lofi mix dropping tonight. Perfect for late-night code & overthinking.",
    tags: ["#musicdrop", "#lofi", "#midnightwave"],
    vibe: "Midnight Wave",
  },
];

export default function HomeShell() {
  const user = useMemo(() => MOCK_USER, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top nav */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2 md:px-4 md:py-3 gap-2 md:gap-4">
          {/* Logo / brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-primary via-accent to-secondary text-xs font-bold tracking-tight shadow-md">
              V
            </div>
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-semibold tracking-tight">
                Vayb
              </span>
              <span className="text-[11px] text-muted-foreground">
                For your current mood.
              </span>
            </div>
          </div>

          {/* Search */}
          <div className="hidden flex-1 items-center justify-center px-4 md:flex">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                className="h-9 w-full rounded-full bg-muted/60 pl-8 text-xs placeholder:text-muted-foreground/70"
                placeholder="Search people, vibes, or moments..."
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 md:gap-2">
            <Button
              size="sm"
              className="hidden rounded-full gap-1.5 text-xs md:inline-flex"
            >
              <PlusCircle className="h-4 w-4" />
              New vibe
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-full"
            >
              <MessageCircle className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-full"
            >
              <Bell className="h-4 w-4" />
            </Button>

            {/* User pill */}
            <Button
              variant="outline"
              size="sm"
              className="hidden items-center gap-2 rounded-full border-border/70 bg-background/60 px-2.5 py-1 text-xs md:flex"
            >
              <Avatar className="h-6 w-6">
                {user.avatarUrl ? (
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                ) : (
                  <AvatarFallback className="text-[11px]">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                )}
              </Avatar>
              <span className="max-w-[90px] truncate">@{user.username}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto flex max-w-6xl gap-3 px-3 py-3 md:gap-4 md:px-4 md:py-4">
        {/* Left sidebar */}
        <aside className="sticky top-[3.5rem] hidden w-[230px] shrink-0 flex-col gap-3 md:flex">
          <Card className="border-border/70 bg-card/80">
            <CardHeader className="flex flex-row items-center gap-3 pb-3">
              <Avatar className="h-10 w-10">
                {user.avatarUrl ? (
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                ) : (
                  <AvatarFallback>
                    {user.name[0]}
                    {user.name.split(" ")[1]?.[0] ?? ""}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold leading-tight">
                  {user.name}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  @{user.username}
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {user.mood && (
                <p className="text-xs text-muted-foreground">{user.mood}</p>
              )}
              <div className="flex items-center justify-between text-[11px]">
                <div className="space-y-0.5">
                  <p className="text-muted-foreground">Following</p>
                  <p className="font-semibold">321</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-muted-foreground">Followers</p>
                  <p className="font-semibold">1,203</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-muted-foreground">Streak</p>
                  <p className="font-semibold">7 days 🔥</p>
                </div>
              </div>
              <Button
                size="sm"
                className="mt-1 w-full rounded-full text-xs"
                variant="outline"
              >
                Edit profile
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/70 bg-card/80">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Compass className="h-4 w-4 text-primary" />
                Discover
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Trending tags</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["#lateNight", "#buildinpublic", "#aesthetic", "#vayb"].map(
                  (tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-full border-border/60 bg-muted/60 px-2 py-0.5 text-[10px]"
                    >
                      {tag}
                    </Badge>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Center feed */}
        <section className="flex min-h-[70vh] flex-1 flex-col gap-3">
          {/* Create post composer */}
          <Card className="border-border/70 bg-card/80">
            <CardContent className="flex flex-col gap-3 p-3 md:p-4">
              <div className="flex items-start gap-2.5">
                <Avatar className="mt-0.5 h-8 w-8">
                  <AvatarFallback className="text-[11px]">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <Input
                    className="h-10 rounded-2xl bg-muted/70 text-xs placeholder:text-muted-foreground/60"
                    placeholder="Share what your Vayb feels like right now..."
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-full"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-full"
                      >
                        <Flame className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      className="rounded-full px-4 text-xs"
                    >
                      Post vibe
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feed list */}
          <ScrollArea className="flex-1 rounded-lg">
            <div className="flex flex-col gap-3 pb-10">
              {MOCK_POSTS.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </ScrollArea>
        </section>

        {/* Right sidebar */}
        <aside className="sticky top-[3.5rem] hidden w-[280px] shrink-0 flex-col gap-3 lg:flex">
          {/* Theme / mood card */}
          <Card className="border-border/70 bg-card/80">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" />
                  Your Vayb
                </span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                  Themes
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ThemeSwitcher />
            </CardContent>
          </Card>

          {/* People suggestions */}
          <Card className="border-border/70 bg-card/80">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">People you may vibe with</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              {[
                { name: "Isha", username: "isha.designs" },
                { name: "Kabir", username: "kabir.codes" },
                { name: "Lia", username: "lia.loops" },
              ].map((p) => (
                <div
                  key={p.username}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="text-[10px]">
                        {p.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium leading-tight">
                        {p.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        @{p.username}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-full px-3 text-[10px]"
                  >
                    Follow
                  </Button>
                </div>
              ))}
              <Separator className="my-1" />
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start px-1 text-[11px] text-muted-foreground"
              >
                <User className="mr-1.5 h-3.5 w-3.5" />
                View all suggestions
              </Button>
            </CardContent>
          </Card>
        </aside>
      </main>
    </div>
  );
}
