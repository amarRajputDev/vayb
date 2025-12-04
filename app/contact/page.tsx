"use client";

import React, { useState } from "react";
import { Mail, HeartHandshake, Phone, MapPin, Loader2, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | { type: "success" | "error"; message: string }>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log(data);

      if (!res.ok) {
        throw new Error(data?.error || "Failed to send message");
      }

      setStatus({
        type: "success",
        message: "Message sent! We’ll get back to you as soon as we can 💌",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setStatus({
        type: "error",
        message: err?.message || "Something went wrong. Please try again.",
      });
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#FFF7ED] via-[#FEFCE8] to-[#FFFFFF]">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 md:flex-row md:px-6 md:py-14">
        {/* Left side: text + details */}
        <div className="md:w-1/2">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-rose-500 shadow-sm border border-rose-100">
            <HeartHandshake className="h-3.5 w-3.5" />
            <span>Need to talk to the Vayb team?</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">
            Let’s make the internet feel softer,
            <span className="block text-rose-500">together.</span>
          </h1>

          <p className="mt-3 text-sm text-slate-600 md:text-[0.95rem]">
            Have feedback, ideas, or a story about how you want Vayb to feel?
            Tell us anything. We read every single message – especially the
            long, oversharing ones.
          </p>

          <div className="mt-6 space-y-3 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium">Email</div>
                <div className="text-slate-500 text-xs md:text-sm">
                  support@vayb.app (demo placeholder)
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium">For urgent issues</div>
                <div className="text-slate-500 text-xs md:text-sm">
                  We’ll add a real support line when we launch – for now, email
                  is best.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-500">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium">We’re building from</div>
                <div className="text-slate-500 text-xs md:text-sm">
                  A few laptops, too many coffees, and a lot of heart.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: form */}
        <div className="md:w-1/2">
          <div className="rounded-3xl border border-white/90 bg-white/90 p-5 shadow-md backdrop-blur">
            <h2 className="text-sm font-semibold text-slate-900">
              Send us a message
            </h2>
            <p className="mt-1 text-[0.8rem] text-slate-500">
              Tell us how you’re feeling about social media, what you want to
              see in Vayb, or anything you think we should know.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="space-y-1">
                <label
                  htmlFor="name"
                  className="text-[0.8rem] font-medium text-slate-700"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-rose-300 focus:outline-none"
                  placeholder="How should we call you?"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="text-[0.8rem] font-medium text-slate-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  required
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-rose-300 focus:outline-none"
                  placeholder="We’ll only use this to reply to you."
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="subject"
                  className="text-[0.8rem] font-medium text-slate-700"
                >
                  Subject (optional)
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-rose-300 focus:outline-none"
                  placeholder="Feedback, bug, idea, love letter…"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="message"
                  className="text-[0.8rem] font-medium text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-rose-300 focus:outline-none"
                  placeholder="Tell us everything. What’s on your mind about Vayb, social apps, or your online world?"
                />
              </div>

              {status && (
                <div
                  className={`rounded-2xl px-3 py-2 text-[0.78rem] ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                      : "bg-rose-50 text-rose-700 border border-rose-100"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
                <p className="mt-1 text-[0.7rem] text-slate-500">
                  We usually reply within a day or two once we’re live. For now,
                  your message helps us shape the app. 💗
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
