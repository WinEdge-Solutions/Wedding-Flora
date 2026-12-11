"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  AlertTriangle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface AdminLoginClientProps {
  supabaseConfigured: boolean;
  isDevelopment: boolean;
}

export function AdminLoginClient({
  supabaseConfigured,
  isDevelopment,
}: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSupabaseSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        setError("Authentication service is currently unavailable.");
        setLoading(false);
        return;
      }

      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInErr) {
        setError(signInErr.message);
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
      setLoading(false);
    }
  };

  const handleLocalDevEnter = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/cms/auth/local-dev", { method: "POST" });
      if (!res.ok) {
        const body = (await res.json()) as { error?: string };
        setError(body.error || "Unable to open local dev studio.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Failed to start local studio session.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#000000] relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="relative z-10 w-full max-w-md">
        {/* TWF Dark Obsidian Vault Card with Interactive Gold Rim */}
        <div className="twf-gold-rim relative bg-[#000000] text-[#FFFFFF] rounded-[20px] shadow-[0_28px_70px_rgba(0,0,0,0.22)] p-7 sm:p-10 space-y-6">
          {/* Circular Emblem & Wordmark Header */}
          <div className="text-center space-y-2.5">
            <div className="w-20 h-20 rounded-full bg-[#0A0A0A] border border-white/15 mx-auto flex items-center justify-center p-3 shadow-lg">
              <div className="relative w-12 h-12">
                <Image
                  src="/images/logo-transparent.png"
                  alt="Wedding Flora Crest"
                  fill
                  unoptimized
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <p className="font-script text-3xl text-[#FF3333] drop-shadow-[0_0_16px_rgba(255,51,51,0.45)] pt-1">
              Wedding Flora
            </p>

            <h1 className="font-display text-2xl sm:text-3xl font-light uppercase tracking-[3px] text-[#F8E5C1]">
              Studio Sign In
            </h1>

            <p className="font-sans text-xs text-white/65 leading-relaxed max-w-xs mx-auto">
              Access the private content, cinema reels &amp; destination manager.
            </p>
          </div>

          {!supabaseConfigured && (
            <div className="p-3.5 rounded-[14px] bg-amber-950/60 border border-amber-400/30 text-amber-200 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <p className="text-[11px] leading-relaxed">
                Supabase environment variables are not configured yet. Add{" "}
                <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
                <code>SUPABASE_SERVICE_ROLE_KEY</code> to enable cloud login.
              </p>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-[14px] bg-[#FF3333]/15 border border-[#FF3333]/40 text-[#FFD4D4] text-xs font-medium text-center"
            >
              {error}
            </div>
          )}

          {supabaseConfigured ? (
            <form onSubmit={handleSupabaseSignIn} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-email"
                  className="text-[11px] font-medium uppercase tracking-[1.5px] text-[#F8E5C1]/85 block"
                >
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin.weddingflora@gmail.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-white/10 border border-white/15 focus:border-[#F8E5C1] rounded-[12px] focus:outline-none text-[#FFFFFF] placeholder-white/35 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="text-[11px] font-medium uppercase tracking-[1.5px] text-[#F8E5C1]/85 block"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 text-sm bg-white/10 border border-white/15 focus:border-[#F8E5C1] rounded-[12px] focus:outline-none text-[#FFFFFF] placeholder-white/35 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-white/55 hover:text-[#F8E5C1] rounded-full transition-colors"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="wf-roll-btn w-full mt-2 h-[44px] rounded-full bg-[#FF3333] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#000000] text-xs font-medium uppercase tracking-[1.5px] transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing In...</span>
                  </span>
                ) : (
                  <span className="wf-roll-inner">
                    <span>
                      Sign In to Studio <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      Sign In to Studio <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </span>
                )}
              </button>
            </form>
          ) : isDevelopment ? (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleLocalDevEnter}
                disabled={loading}
                className="w-full h-[44px] rounded-full bg-[#FF3333] hover:bg-[#FFFFFF] hover:text-[#000000] text-white text-xs font-medium uppercase tracking-[1.5px] transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{loading ? "Opening Studio..." : "Open Local Dev Studio"}</span>
              </button>
            </div>
          ) : (
            <p className="text-xs text-white/60 text-center py-2">
              Admin sign-in is disabled until cloud credentials are configured.
            </p>
          )}

          {/* Security Footer Row */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/55">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF3333]" />
              <span>Authorized Team Only</span>
            </span>
            <Link
              href="/"
              className="font-medium uppercase tracking-wider text-[#F8E5C1] hover:text-[#FF3333] transition-colors"
            >
              ← Return to Site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
