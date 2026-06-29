"use client";

import { useState, Suspense, useTransition } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { loginAction, registerAction, forgotPasswordAction } from "@/lib/actions/auth";

type Tab = "login" | "register" | "forgot";

function AuthContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTab: Tab = searchParams.get("tab") === "register" ? "register" : "login";
  const [tab, setTab]               = useState<Tab>(initialTab);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError]           = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function handleGoogleSignIn() {
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/" });
    setGoogleLoading(false);
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await loginAction(fd);
      if (result?.error) {
        setError(result.error);
      } else {
        router.push("/");
        router.refresh();
      }
    });
  }

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await registerAction(fd);
      if (result?.error) {
        setError(result.error);
      } else {
        setSuccessMsg("Conta criada com sucesso! Verifique o seu email para confirmar o registo.");
      }
    });
  }

  async function handleForgot(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      await forgotPasswordAction(fd);
      setSuccessMsg("Se o email existir, receberá instruções para redefinir a sua palavra-passe.");
    });
  }

  return (
    <div className="min-h-[calc(100vh-128px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#1f4080] flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" fill="white" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M18 4l2 2-5 5" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="text-left">
              <span className="font-bold text-[#0d1b35] text-base leading-none block">Investigadores</span>
              <span className="text-[#2a5ba8] text-xs font-semibold tracking-widest uppercase">Cabo Verde</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-[#0d1b35]">
            {tab === "login" ? "Bem-vindo de volta" : tab === "register" ? "Criar conta" : "Recuperar acesso"}
          </h1>
          <p className="text-[#475569] text-sm mt-1">
            {tab === "login" ? "Aceda ao seu perfil de investigador"
              : tab === "register" ? "Registe-se gratuitamente no portal"
              : "Enviaremos instruções para o seu email"}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm p-6 sm:p-8">
          {/* Tab switcher */}
          {tab !== "forgot" && (
            <div className="flex rounded-xl bg-[#f1f5f9] p-1 mb-6">
              {(["login", "register"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => { setTab(t); setError(null); setSuccessMsg(null); }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                    tab === t ? "bg-white text-[#0d1b35] shadow-sm" : "text-[#475569] hover:text-[#0d1b35]"
                  }`}
                >
                  {t === "login" ? "Entrar" : "Registar"}
                </button>
              ))}
            </div>
          )}

          {/* Feedback messages */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-start gap-2">
              <span className="shrink-0 mt-0.5">⚠️</span>
              <span>{error}</span>
            </div>
          )}
          {successMsg && (
            <div className="mb-4 p-3 bg-[#ccfbf1] border border-[#0d9488] text-[#0a7c73] rounded-xl text-sm flex items-start gap-2">
              <span className="shrink-0 mt-0.5">✅</span>
              <span>{successMsg}</span>
            </div>
          )}

          {/* Google Sign In */}
          {tab !== "forgot" && (
            <>
              <button
                onClick={handleGoogleSignIn}
                disabled={googleLoading || isPending}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-[#e2e8f0] hover:border-[#2a5ba8] hover:bg-[#f0f6ff] text-[#0d1b35] font-semibold py-3 rounded-xl transition-all mb-4 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {googleLoading ? (
                  <svg className="animate-spin w-5 h-5 text-[#94a3b8]" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                )}
                <span>{tab === "login" ? "Entrar com Google" : "Registar com Google"}</span>
              </button>

              <div className="relative flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-[#e2e8f0]" />
                <span className="text-xs text-[#94a3b8] font-medium">ou com email</span>
                <div className="flex-1 h-px bg-[#e2e8f0]" />
              </div>
            </>
          )}

          {/* LOGIN form */}
          {tab === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0d1b35] mb-1.5">Email</label>
                <input name="identifier" type="email" required autoComplete="email"
                  placeholder="investigador@unicv.edu.cv"
                  className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm text-[#0d1b35] placeholder-[#94a3b8] focus:outline-none focus:border-[#2a5ba8] focus:ring-2 focus:ring-[#2a5ba8]/20 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0d1b35] mb-1.5">Palavra-passe</label>
                <input name="password" type="password" required autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm text-[#0d1b35] placeholder-[#94a3b8] focus:outline-none focus:border-[#2a5ba8] focus:ring-2 focus:ring-[#2a5ba8]/20 transition" />
              </div>
              <div className="flex justify-end">
                <button type="button" onClick={() => { setTab("forgot"); setError(null); setSuccessMsg(null); }}
                  className="text-sm text-[#2a5ba8] hover:underline">
                  Esqueceu a palavra-passe?
                </button>
              </div>
              <button type="submit" disabled={isPending}
                className="w-full bg-[#1f4080] text-white font-semibold py-3 rounded-xl hover:bg-[#14284f] transition-colors text-sm disabled:opacity-60 flex items-center justify-center gap-2">
                {isPending && <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                Entrar
              </button>
            </form>
          )}

          {/* REGISTER form */}
          {tab === "register" && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0d1b35] mb-1.5">Nome de utilizador</label>
                <input name="username" type="text" required autoComplete="username"
                  placeholder="maria.silva"
                  className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm text-[#0d1b35] placeholder-[#94a3b8] focus:outline-none focus:border-[#2a5ba8] focus:ring-2 focus:ring-[#2a5ba8]/20 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0d1b35] mb-1.5">Email Institucional</label>
                <input name="email" type="email" required autoComplete="email"
                  placeholder="investigador@unicv.edu.cv"
                  className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm text-[#0d1b35] placeholder-[#94a3b8] focus:outline-none focus:border-[#2a5ba8] focus:ring-2 focus:ring-[#2a5ba8]/20 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0d1b35] mb-1.5">Palavra-passe <span className="text-[#94a3b8] font-normal">(mín. 8 caracteres)</span></label>
                <input name="password" type="password" required autoComplete="new-password" minLength={8}
                  placeholder="••••••••"
                  className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm text-[#0d1b35] placeholder-[#94a3b8] focus:outline-none focus:border-[#2a5ba8] focus:ring-2 focus:ring-[#2a5ba8]/20 transition" />
              </div>
              <button type="submit" disabled={isPending}
                className="w-full bg-[#1f4080] text-white font-semibold py-3 rounded-xl hover:bg-[#14284f] transition-colors text-sm disabled:opacity-60 flex items-center justify-center gap-2">
                {isPending && <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                Criar Conta
              </button>
              <p className="text-xs text-[#94a3b8] text-center leading-relaxed">
                Ao criar uma conta aceita os{" "}
                <Link href="/sobre#termos" className="text-[#2a5ba8] hover:underline">Termos de Uso</Link>
                {" "}e a{" "}
                <Link href="/sobre#privacidade" className="text-[#2a5ba8] hover:underline">Política de Privacidade</Link>.
              </p>
            </form>
          )}

          {/* FORGOT PASSWORD form */}
          {tab === "forgot" && (
            <form onSubmit={handleForgot} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0d1b35] mb-1.5">Email da conta</label>
                <input name="email" type="email" required autoComplete="email"
                  placeholder="investigador@unicv.edu.cv"
                  className="w-full border border-[#e2e8f0] rounded-xl px-4 py-2.5 text-sm text-[#0d1b35] placeholder-[#94a3b8] focus:outline-none focus:border-[#2a5ba8] focus:ring-2 focus:ring-[#2a5ba8]/20 transition" />
              </div>
              <button type="submit" disabled={isPending}
                className="w-full bg-[#1f4080] text-white font-semibold py-3 rounded-xl hover:bg-[#14284f] transition-colors text-sm disabled:opacity-60 flex items-center justify-center gap-2">
                {isPending && <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
                Enviar Email de Recuperação
              </button>
              <button type="button" onClick={() => { setTab("login"); setError(null); setSuccessMsg(null); }}
                className="w-full text-sm text-[#475569] hover:text-[#0d1b35] py-2">
                ← Voltar ao login
              </button>
            </form>
          )}
        </div>

        {/* ORCID */}
        {tab !== "forgot" && (
          <div className="mt-4 bg-white rounded-2xl border border-[#e2e8f0] p-4 text-center">
            <p className="text-xs text-[#475569] mb-3 font-medium">Também pode entrar com o seu ID científico</p>
            <button className="inline-flex items-center gap-2 bg-[#a6ce39] text-[#0d1b35] font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-[#8fb82a] transition-colors">
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#a6ce39] font-black text-xs">iD</span>
              Entrar com ORCID
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-[#94a3b8]">A carregar...</div>}>
      <AuthContent />
    </Suspense>
  );
}
