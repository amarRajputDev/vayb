"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  HeartHandshake,
  Users,
  MessageCircle,
  Sparkles,
  SmilePlus,
  Palette,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";


const features = [
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: "Closer with your people",
    desc: "Share the real updates with friends who actually care, not just followers.",
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: "Safe space to talk",
    desc: "Open up about crushes, bad days, or overthinking – without fear of being judged.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Little circles, big feelings",
    desc: "Create tiny circles for besties, classmates, or that one special person.",
  },
];

const themeOptions = [
  { id: "comfort", label: "Comfort", subtitle: "warm & safe" },
  { id: "crush", label: "Crush", subtitle: "soft & romantic" },
  { id: "chaos", label: "Chaos", subtitle: "bright & playful" },
  { id: "glow", label: "Glow", subtitle: "light & dreamy" },
  { id: "calm", label: "Calm", subtitle: "cool & peaceful" },
];

export default function HomePage() {
  const router = useRouter();
  const [themeId, setThemeId] = useState("comfort");

  const palette = getThemePalette(themeId);

  return (
    <div
      className="min-h-screen text-slate-900"
      style={{ background: palette.pageBg }}
    >
      {/* Soft pastel blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-24 -left-10 h-72 w-72 rounded-full blur-3xl opacity-60"
          style={{ background: palette.blobA }}
        />
        <div
          className="absolute top-1/3 -right-16 h-80 w-80 rounded-full blur-3xl opacity-60"
          style={{ background: palette.blobB }}
        />
        <div
          className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full blur-3xl opacity-60"
          style={{ background: palette.blobC }}
        />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-bold shadow-md"
              style={{
                backgroundImage: palette.accentGradient,
                color: palette.logoText,
              }}
            >
              V
            </div>
            <span className="text-lg font-semibold tracking-wide text-slate-900">
              Vayb
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#themes" className="hover:text-slate-900">
              Themes
            </a>
            <a href="#how" className="hover:text-slate-900">
              How it works
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => router.push("/auth")} className="hidden rounded-full border border-slate-200 px-4 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 md:inline-flex">
              Log in
            </button>
            <button
              className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold shadow-md hover:shadow-lg"
              style={{
                backgroundImage: palette.accentGradient,
                color: palette.primaryButtonText,
              }}
            >
              Get the app
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 md:px-6 md:pt-16">
        {/* HERO */}
        <section className="flex flex-col items-center gap-10 md:flex-row md:gap-12">
          <div className="md:w-1/2">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs shadow-sm"
              style={{
                borderColor: palette.badgeBorder,
                backgroundColor: palette.badgeBg,
                color: palette.badgeText,
              }}
            >
              <Sparkles className="h-3 w-3" />
              <span>Social, but softer.</span>
            </div>

            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-[3.2rem]">
              A small, safe internet
              <br />
              for{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: palette.headingGradient }}
              >
                you & your people
              </span>
              .
            </h1>

            <p className="mt-4 max-w-xl text-sm text-slate-600 md:text-[0.95rem]">
              Vayb is a gentle social space for group chats, inside jokes,
              crush stories, and late-night overthinking. Share as yourself or
              switch to a softer anonymous mode when it feels too heavy to be
              “online”.
            </p>

            {/* THEME SELECTOR DEMO */}
            <div className="mt-5">
              <div className="flex items-center gap-2 text-[0.75rem] text-slate-500">
                <Palette className="h-4 w-4" />
                <span>Tap a mood to preview the app’s vibe:</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {themeOptions.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setThemeId(t.id)}
                    className={
                      "flex items-center gap-2 rounded-full border px-3 py-1 text-[0.75rem] transition " +
                      (themeId === t.id
                        ? "shadow-sm"
                        : "hover:border-slate-300 hover:bg-white/80")
                    }
                    style={{
                      borderColor:
                        themeId === t.id
                          ? palette.themeChipBorderActive
                          : palette.themeChipBorder,
                      backgroundColor:
                        themeId === t.id
                          ? palette.themeChipBgActive
                          : palette.themeChipBg,
                      color:
                        themeId === t.id
                          ? palette.themeChipTextActive
                          : palette.themeChipText,
                    }}
                  >
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: getThemeDotColor(t.id) }}
                    />
                    <span className="font-medium">{t.label}</span>
                    <span className="text-[0.7rem] opacity-70">
                      {t.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold shadow-md hover:shadow-lg"
                style={{
                  backgroundColor: palette.primaryButtonBg,
                  color: palette.primaryButtonText,
                }}
              >
                Join early friends list
                <ArrowRight className="h-4 w-4" />
              </button>
              <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                See how it feels
              </button>
              <p className="w-full text-[0.7rem] text-slate-500 md:text-[0.75rem]">
                No spam. We’ll only send you a private invite when Vayb is ready
                in your region.
              </p>
            </div>
          </div>

          {/* PHONE MOCKUP */}
          <div className="relative mt-4 w-full md:mt-0 md:w-1/2">
            <div
              className="relative mx-auto h-[420px] w-[240px] rounded-[2rem] border bg-gradient-to-b p-3 shadow-xl"
              style={{
                borderColor: palette.phoneBorder,
                backgroundImage: palette.phoneShellGradient,
              }}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-2 text-[0.6rem] text-slate-500">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <span>Vayb</span>
                  <span className="h-3 w-4 rounded-full bg-slate-400/70" />
                </div>
              </div>

              {/* Inner screen */}
              <div className="mt-3 flex h-full flex-col rounded-2xl bg-white/90 p-3 shadow-inner">
                {/* Top identity toggle */}
                <div className="flex items-center justify-between rounded-full bg-slate-100 p-1 text-[0.6rem]">
                  <button
                    className="flex-1 rounded-full bg-white px-2 py-1 text-[0.65rem] font-semibold text-slate-800 shadow-sm"
                    style={{ boxShadow: palette.meChipShadow }}
                  >
                    Friends
                  </button>
                  <button className="flex-1 rounded-full px-2 py-1 text-slate-500">
                    Soft anon
                  </button>
                </div>

                {/* Mood row */}
                <div className="mt-3 flex flex-wrap gap-1.5 text-[0.55rem]">
                  <span className="rounded-full bg-rose-100 px-2 py-1 text-rose-600">
                    💌 Talking about my crush
                  </span>
                  <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-700">
                    😵‍💫 Overthinking
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-emerald-700">
                    🌱 Trying to grow
                  </span>
                </div>

                {/* Posts preview */}
                <div className="mt-3 flex-1 space-y-2 overflow-hidden">
                  <div className="rounded-2xl bg-white p-2 text-[0.65rem] text-slate-800 shadow-sm">
                    <div className="mb-1 flex items-center justify-between text-[0.55rem] text-slate-500">
                      <span>@meghana</span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">
                        Close friends
                      </span>
                    </div>
                    <p>
                      “Dropped a long text in our Vayb circle instead of
                      Instagram stories and it felt… actually safe.”
                    </p>
                  </div>

                  <div className="rounded-2xl bg-rose-50 p-2 text-[0.65rem] text-rose-900 border border-rose-100">
                    <div className="mb-1 flex items-center justify-between text-[0.55rem] text-rose-500">
                      <span>soft anonymous</span>
                      <span className="rounded-full bg-white/70 px-2 py-0.5 text-rose-500">
                        Secret crush talk
                      </span>
                    </div>
                    <p>
                      “Is it normal to reread chats with someone 100 times a
                      day, or am I just hopelessly in like?”
                    </p>
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="mt-2 flex items-center justify-between rounded-full bg-slate-100 px-3 py-2 text-[0.6rem] text-slate-500">
                  <span className="font-medium text-slate-800">Home</span>
                  <span>Circles</span>
                  <span>Messages</span>
                  <span>Me</span>
                </div>
              </div>
            </div>

            <div
              className="absolute inset-x-10 bottom-[-40px] h-24 rounded-full blur-2xl"
              style={{ backgroundColor: palette.phoneGlow }}
            />
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="mt-16">
          <h2 className="text-center text-xl font-semibold md:text-2xl text-slate-900">
            Social, but gentle.
          </h2>
          <p className="mt-2 text-center text-xs text-slate-600 md:text-[0.85rem]">
            Vayb is for group selfies, voice notes, panic-texts, and “I just
            need to tell someone this” moments.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur"
              >
                <div className="mb-3 inline-flex items-center justify-center rounded-xl bg-rose-100 p-2 text-rose-500">
                  {f.icon}
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-[0.8rem] text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* THEMES PREVIEW */}
        <section id="themes" className="mt-16">
          <div className="flex items-center gap-2">
            <SmilePlus className="h-5 w-5 text-rose-400" />
            <h2 className="text-lg font-semibold md:text-xl text-slate-900">
              Choose how your internet feels.
            </h2>
          </div>
          <p className="mt-2 max-w-xl text-xs text-slate-600 md:text-[0.85rem]">
            Vayb isn’t just light or dark mode. Your colors follow your
            feelings: soft for tired days, bright for good ones, and calm when
            you’re anxious.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <ThemeCard
              title="Comfort mode"
              desc="Warm beiges and blush tones when you just want to be held by your group chat."
              swatchA="#FDE9E4"
              swatchB="#F9D7EC"
              swatchC="#FDF2E9"
            />
            <ThemeCard
              title="Crush mode"
              desc="Soft pinks and lilacs for late-night heart dumps and sweet little confessions."
              swatchA="#FCE7F3"
              swatchB="#E9D5FF"
              swatchC="#FDE68A"
            />
            <ThemeCard
              title="Calm mode"
              desc="Mint, sky, and sea-glass for anxious afternoons where you just need quiet."
              swatchA="#DCFCE7"
              swatchB="#E0F2FE"
              swatchC="#CCFBF1"
            />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="mt-16">
          <h2 className="text-center text-xl font-semibold md:text-2xl text-slate-900">
            How Vayb works
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Step
              step="01"
              title="Bring your circle"
              desc="Sign up, grab your username, and drop an invite link in your existing group chats."
            />
            <Step
              step="02"
              title="Pick your Vayb"
              desc="Choose a theme that matches your current season — comfort, chaos, calm, or crush."
            />
            <Step
              step="03"
              title="Talk like it’s 2 AM"
              desc="Share honestly. Be yourself or soften into anonymous when you don’t want your name attached."
            />
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-r from-rose-100 via-amber-100 to-sky-100 p-[1px] shadow-md">
            <div className="rounded-3xl bg-white/80 px-6 py-8 md:px-10 md:py-10">
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-400">
                    Early friends list
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900 md:text-2xl">
                    Be there for the first group call.
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.85rem] text-slate-600">
                    We’re opening Vayb slowly, city by city. Drop your email
                    and we’ll send you a private invite for you and your
                    closest people.
                  </p>
                </div>

                <div className="w-full max-w-sm">
                  <form
                    className="flex flex-col gap-2 md:flex-row"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <input
                      type="email"
                      placeholder="Your email"
                      className="flex-1 rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-rose-300 focus:outline-none"
                    />
                    <button className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">
                      Join waitlist
                    </button>
                  </form>
                  <p className="mt-1 text-[0.75rem] text-slate-500">
                    You can leave whenever. No newsletters, no brand spam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white/70 py-4 text-[0.75rem] text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 md:flex-row md:px-6">
          <span>© {new Date().getFullYear()} Vayb. Built for softer connections.</span>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-slate-800">
              Privacy
            </Link>
            <Link href="#" className="hover:text-slate-800">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-slate-800">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* helpers */

function getThemePalette(id: string) {
  switch (id) {
    case "crush":
      return {
        pageBg: "linear-gradient(to bottom, #FFF7FB, #FEFBF3)",
        blobA: "#F9A8D4",
        blobB: "#E9D5FF",
        blobC: "#FDE68A",
        accentGradient: "linear-gradient(to right, #FB7185, #F97316, #F973AA)",
        headingGradient:
          "linear-gradient(to right, #FB7185, #EC4899, #A855F7)",
        badgeBg: "rgba(252, 231, 243, 0.9)",
        badgeBorder: "rgba(251, 113, 133, 0.8)",
        badgeText: "#9F1239",
        logoText: "#FFFFFF",
        primaryButtonBg: "#0F172A",
        primaryButtonText: "#FFFFFF",
        themeChipBg: "rgba(255,255,255,0.8)",
        themeChipBgActive: "#FCE7F3",
        themeChipBorder: "rgba(248, 187, 208, 0.8)",
        themeChipBorderActive: "#F472B6",
        themeChipText: "#4B5563",
        themeChipTextActive: "#9F1239",
        phoneBorder: "rgba(248, 187, 208, 0.8)",
        phoneShellGradient:
          "linear-gradient(to bottom, #FCE7F3, #FEF3C7, #FFFFFF)",
        phoneGlow: "rgba(248, 187, 208, 0.9)",
        meChipShadow: "0 1px 3px rgba(248, 113, 113, 0.35)",
      };
    case "chaos":
      return {
        pageBg: "linear-gradient(to bottom, #FEFCE8, #ECFEFF)",
        blobA: "#F97316",
        blobB: "#22C55E",
        blobC: "#38BDF8",
        accentGradient:
          "linear-gradient(to right, #F97316, #22C55E, #3B82F6)",
        headingGradient:
          "linear-gradient(to right, #F59E0B, #22C55E, #0EA5E9)",
        badgeBg: "rgba(254, 249, 195, 0.9)",
        badgeBorder: "rgba(250, 204, 21, 0.8)",
        badgeText: "#854D0E",
        logoText: "#1F2933",
        primaryButtonBg: "#0F172A",
        primaryButtonText: "#FFFFFF",
        themeChipBg: "rgba(255,255,255,0.8)",
        themeChipBgActive: "#FEF9C3",
        themeChipBorder: "rgba(253, 224, 71, 0.8)",
        themeChipBorderActive: "#FACC15",
        themeChipText: "#4B5563",
        themeChipTextActive: "#854D0E",
        phoneBorder: "rgba(253, 224, 71, 0.8)",
        phoneShellGradient:
          "linear-gradient(to bottom, #FEF9C3, #BBF7D0, #E0F2FE)",
        phoneGlow: "rgba(253, 224, 71, 0.7)",
        meChipShadow: "0 1px 3px rgba(250, 204, 21, 0.4)",
      };
    case "glow":
      return {
        pageBg: "linear-gradient(to bottom, #EEF2FF, #FAF5FF)",
        blobA: "#A5B4FC",
        blobB: "#E9D5FF",
        blobC: "#FDBA74",
        accentGradient:
          "linear-gradient(to right, #A855F7, #6366F1, #F97316)",
        headingGradient:
          "linear-gradient(to right, #6366F1, #A855F7, #F59E0B)",
        badgeBg: "rgba(238, 242, 255, 0.9)",
        badgeBorder: "rgba(129, 140, 248, 0.8)",
        badgeText: "#3730A3",
        logoText: "#FFFFFF",
        primaryButtonBg: "#0F172A",
        primaryButtonText: "#FFFFFF",
        themeChipBg: "rgba(255,255,255,0.85)",
        themeChipBgActive: "#EDE9FE",
        themeChipBorder: "rgba(199, 210, 254, 0.9)",
        themeChipBorderActive: "#A855F7",
        themeChipText: "#4B5563",
        themeChipTextActive: "#4C1D95",
        phoneBorder: "rgba(199, 210, 254, 0.9)",
        phoneShellGradient:
          "linear-gradient(to bottom, #EEF2FF, #EDE9FE, #FFF7ED)",
        phoneGlow: "rgba(199, 210, 254, 0.8)",
        meChipShadow: "0 1px 3px rgba(129, 140, 248, 0.4)",
      };
    case "calm":
      return {
        pageBg: "linear-gradient(to bottom, #ECFDF5, #EFF6FF)",
        blobA: "#6EE7B7",
        blobB: "#7DD3FC",
        blobC: "#A7F3D0",
        accentGradient:
          "linear-gradient(to right, #22C55E, #14B8A6, #3B82F6)",
        headingGradient:
          "linear-gradient(to right, #22C55E, #0EA5E9, #6366F1)",
        badgeBg: "rgba(236, 253, 245, 0.9)",
        badgeBorder: "rgba(34, 197, 94, 0.7)",
        badgeText: "#166534",
        logoText: "#FFFFFF",
        primaryButtonBg: "#0F172A",
        primaryButtonText: "#FFFFFF",
        themeChipBg: "rgba(255,255,255,0.85)",
        themeChipBgActive: "#DCFCE7",
        themeChipBorder: "rgba(187, 247, 208, 0.9)",
        themeChipBorderActive: "#22C55E",
        themeChipText: "#4B5563",
        themeChipTextActive: "#166534",
        phoneBorder: "rgba(187, 247, 208, 0.9)",
        phoneShellGradient:
          "linear-gradient(to bottom, #ECFDF5, #E0F2FE, #FDFDFE)",
        phoneGlow: "rgba(187, 247, 208, 0.8)",
        meChipShadow: "0 1px 3px rgba(34, 197, 94, 0.35)",
      };
    case "comfort":
    default:
      return {
        pageBg: "linear-gradient(to bottom, #FFF7ED, #FEFCE8)",
        blobA: "#FDBA74",
        blobB: "#F9A8D4",
        blobC: "#FDE68A",
        accentGradient:
          "linear-gradient(to right, #FB7185, #F97316, #FACC15)",
        headingGradient:
          "linear-gradient(to right, #FB7185, #F97316, #FACC15)",
        badgeBg: "rgba(255, 247, 237, 0.9)",
        badgeBorder: "rgba(253, 186, 116, 0.9)",
        badgeText: "#92400E",
        logoText: "#111827",
        primaryButtonBg: "#0F172A",
        primaryButtonText: "#FFFFFF",
        themeChipBg: "rgba(255,255,255,0.85)",
        themeChipBgActive: "#FFEDD5",
        themeChipBorder: "rgba(fed7aa, 0.9)",
        themeChipBorderActive: "#FB923C",
        themeChipText: "#4B5563",
        themeChipTextActive: "#92400E",
        phoneBorder: "rgba(253, 186, 116, 0.9)",
        phoneShellGradient:
          "linear-gradient(to bottom, #FFF7ED, #FFFBEB, #FFFFFF)",
        phoneGlow: "rgba(253, 186, 116, 0.8)",
        meChipShadow: "0 1px 3px rgba(248, 171, 104, 0.35)",
      };
  }
}

function getThemeDotColor(id: string) {
  switch (id) {
    case "comfort":
      return "#FDBA74";
    case "crush":
      return "#FB7185";
    case "chaos":
      return "#FACC15";
    case "glow":
      return "#A855F7";
    case "calm":
      return "#22C55E";
    default:
      return "#94A3B8";
  }
}

function Step({ step, title, desc }: { step: string; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur">
      <div className="text-xs font-mono text-rose-400">{step}</div>
      <h3 className="mt-2 text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-[0.8rem] text-slate-600">{desc}</p>
    </div>
  );
}

function ThemeCard({
  title,
  desc,
  swatchA,
  swatchB,
  swatchC,
}: {
  title: string;
  desc: string;
  swatchA: string;
  swatchB: string;
  swatchC: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur">
      <div className="relative">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-[0.8rem] text-slate-600">{desc}</p>
        <div className="mt-4 flex gap-2">
          <span
            className="h-7 w-7 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: swatchA }}
          />
          <span
            className="h-7 w-7 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: swatchB }}
          />
          <span
            className="h-7 w-20 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: swatchC }}
          />
        </div>
      </div>
    </div>
  );
}
