"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sparkles } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleMode = () => {
    setErrorMsg(null);
    setPassword("");
    setMode(mode === "login" ? "signup" : "login");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const url =
        mode === "signup"
          ? "/api/auth/register"
          : "/api/auth/login";

      const payload =
        mode === "signup"
          ? { name, email, username, password }
          : { emailOrUsername, password };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("debug", data);

      if (!res.ok) {
        setErrorMsg(data?.error || "Something went wrong.");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="
      min-h-screen 
      flex items-center justify-center 
      px-4 
      bg-gradient-to-br 
      from-pink-100 via-purple-100 to-blue-100
      text-slate-700
    ">
      <div className="max-w-md w-full">
        <Card className="
          bg-white/60 
          backdrop-blur-2xl 
          border border-white/70 
          shadow-lg 
          rounded-2xl
        ">
          <CardHeader className="space-y-2 text-center">
            {/* Top Badge */}
            <div className="
              inline-flex items-center gap-2 
              rounded-full 
              bg-gradient-to-r from-pink-200 to-blue-200
              px-3 py-1 
              text-xs font-medium text-slate-700
              shadow-sm
            ">
              <Sparkles className="h-3 w-3 text-pink-500" />
              <span>Welcome to Vayb</span>
            </div>

            {/* Title */}
            <CardTitle className="text-2xl font-semibold tracking-tight text-slate-800">
              {mode === "login"
                ? "Log in to your vibe ✨"
                : "Create your Vayb account ✨"}
            </CardTitle>

            <p className="text-xs text-slate-600">
              {mode === "login"
                ? "Enter your credentials to continue."
                : "Pick a unique username & join the vibe."}
            </p>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* SIGNUP FIELDS */}
              {mode === "signup" && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs text-slate-600">Name</label>
                    <Input
                      className="bg-white/80 border-slate-300"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-600">Username</label>
                    <Input
                      className="bg-white/80 border-slate-300"
                      placeholder="@yourvayb"
                      value={username}
                      onChange={(e) => setUsername(e.target.value.trim())}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-600">Email</label>
                    <Input
                      type="email"
                      className="bg-white/80 border-slate-300"
                      placeholder="[email protected]"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </>
              )}

              {/* LOGIN FIELD */}
              {mode === "login" && (
                <div className="space-y-1">
                  <label className="text-xs text-slate-600">
                    Email or username
                  </label>
                  <Input
                    className="bg-white/80 border-slate-300"
                    placeholder="your email or @username"
                    value={emailOrUsername}
                    onChange={(e) => setEmailOrUsername(e.target.value)}
                  />
                </div>
              )}

              {/* Password */}
              <div className="space-y-1">
                <label className="text-xs text-slate-600">Password</label>
                <Input
                  type="password"
                  className="bg-white/80 border-slate-300"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Minimum 6 characters.
                </p>
              </div>

              {/* Error Box */}
              {errorMsg && (
                <div className="
                  rounded-md 
                  bg-red-100 
                  border border-red-300 
                  px-3 py-2 
                  text-xs text-red-700
                ">
                  {errorMsg}
                </div>
              )}

              {/* AUTH BUTTON */}
              <Button
                type="submit"
                disabled={loading}
                className="
                  w-full 
                  rounded-full 
                  font-medium
                  bg-gradient-to-r from-pink-400 to-blue-400
                  hover:from-pink-500 hover:to-blue-500
                  text-white shadow-md
                "
              >
                {loading
                  ? "Please wait..."
                  : mode === "login"
                  ? "Log in"
                  : "Create account"}
              </Button>
            </form>

            <Separator className="bg-slate-300/50 my-2" />

            {/* Toggle link */}
            <p className="text-[11px] text-center text-slate-600">
              {mode === "login" ? (
                <>
                  New here?{" "}
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="underline underline-offset-2 text-purple-600"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="underline underline-offset-2 text-purple-600"
                  >
                    Log in instead
                  </button>
                </>
              )}
            </p>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="mt-4 text-center text-[11px] text-slate-500">
          A soft place for real vibes ✨ Built for Gen Z.
        </p>
      </div>
    </div>
  );
}
