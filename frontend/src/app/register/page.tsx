"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FileText, ArrowRight, User, Mail, Lock, ShieldCheck } from "lucide-react";
import client from "@/lib/api/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      await client.post("/auth/register", { name, email, password });
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.error?.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-surface-900 font-sans selection:bg-brand-primary/30">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-brand-primary/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-brand-secondary/20 blur-[120px]" />

      <div className="relative flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-[440px]">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center justify-center space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary shadow-xl shadow-brand-primary/20">
                <FileText className="h-7 w-7 text-white" />
              </div>
            </Link>
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight text-white">Create Account</h1>
              <p className="mt-2 text-surface-400">Join DocuMind and start chatting with your data</p>
            </div>
          </div>

          {/* Card */}
          <div className="glass-dark rounded-3xl p-8 shadow-2xl">
            {error && (
              <div className="mb-6 flex items-center space-x-2 rounded-xl bg-red-500/10 p-4 text-sm text-red-400 border border-red-500/20">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="pt-2">
                <Button 
                  type="submit" 
                  className="w-full py-4 text-base" 
                  isLoading={isLoading}
                >
                  Create Account
                  {!isLoading && <ArrowRight className="ml-2 h-5 w-5" />}
                </Button>
              </div>
            </form>

            <div className="mt-8 flex items-center justify-center space-x-2 text-sm text-surface-400">
              <p>Already have an account?</p>
              <Link href="/login" className="font-semibold text-white hover:text-brand-primary transition-colors">
                Sign In
              </Link>
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-8 flex items-center justify-center space-x-6 text-surface-500 text-xs font-medium uppercase tracking-widest">
            <span>GDPR Ready</span>
            <div className="h-1 w-1 rounded-full bg-surface-700" />
            <span>Local Processing</span>
            <div className="h-1 w-1 rounded-full bg-surface-700" />
            <span>End-to-End Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
}
