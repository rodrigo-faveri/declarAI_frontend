"use client";

import Link from "next/link";
import InteractiveDemo from "./InteractiveDemo";
import {
  ArrowRight,
  CheckCircle2,
  CirclePlay,
  FileCheck2,
  FolderCheck,
  LayoutGrid,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type PublicLandingProps = {
  loggingInAs: string | null;
  onDevLogin: (email: string, name: string) => void | Promise<void>;
  onLogin: () => void;
  showDevelopmentAccess: boolean;
};

const devProfiles = [
  ["usuario.free@declaria.local", "Usuario Free", "Free"],
  ["tecnico@declaria.local", "Time Tecnico", "Técnico"],
  ["admin@declaria.local", "Administrador", "Admin"],
] as const;

const landingLinks = [
  { href: "#como-funciona", label: "Como funciona", icon: CirclePlay, accent: "bg-emerald-400/10 text-emerald-300" },
  { href: "#funcionalidades", label: "Funcionalidades", icon: LayoutGrid, accent: "bg-sky-400/10 text-sky-300" },
];

export default function PublicLanding({
  loggingInAs,
  onDevLogin,
  onLogin,
  showDevelopmentAccess,
}: PublicLandingProps) {

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04101d] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-52 h-[34rem] w-[48rem] rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-40 top-0 h-[34rem] w-[48rem] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent" />
      </div>

      <header className="relative z-20 border-b border-white/[0.07] bg-[#04101d]/70 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8 md:flex-nowrap lg:px-12">
          <a href="#inicio" className="flex items-center gap-3" aria-label="DeclarIA — início">
            <span className="grid size-10 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300">
              <FileCheck2 size={23} strokeWidth={1.8} />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              Declar<span className="text-emerald-400">IA</span>
            </span>
          </a>

          <nav className="order-last flex w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1 md:order-none md:w-auto md:flex-nowrap" aria-label="Navegação principal">
            {landingLinks.map(({ href, label, icon: Icon, accent }) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:px-3 sm:text-sm md:flex-none"
              >
                <span className={`grid size-7 shrink-0 place-items-center rounded-lg ${accent}`}>
                  <Icon size={16} aria-hidden="true" />
                </span>
                {label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onLogin}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 text-sm font-semibold text-slate-950 shadow-[0_12px_34px_rgba(16,185,129,0.2)] transition hover:bg-emerald-300 sm:px-5"
          >
            <ShieldCheck size={17} />
            <span className="hidden sm:inline">Entrar com Authentik</span>
            <span className="sm:hidden">Entrar</span>
          </button>
        </div>
      </header>

      <section id="inicio" className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] xl:gap-16">
          <div className="max-w-2xl">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/[0.08] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                <Sparkles size={13} /> Assistente fiscal com IA
              </span>
              <span className="inline-flex items-center rounded-full border border-sky-300/25 bg-sky-400/[0.08] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200">
                IRPF 2026
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.6rem] xl:text-[4.15rem]">
              Seu Imposto de Renda, <span className="text-emerald-400">mais simples com IA.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Tire dúvidas, organize seus documentos e acompanhe cada etapa da declaração em um único lugar, sempre com você no controle da revisão final.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onLogin}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 text-sm font-bold text-slate-950 shadow-[0_18px_45px_rgba(16,185,129,0.25)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Começar gratuitamente <ArrowRight size={18} />
              </button>
              <Link
                href="/demonstracao"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.035] px-6 text-sm font-semibold text-white transition hover:border-emerald-300/40 hover:bg-white/[0.07]"
              >
                <CirclePlay size={19} className="text-emerald-300" /> Veja como funciona
              </Link>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              Acesso pela autenticação segura configurada no ambiente. O DeclarIA apoia sua organização e não substitui a conferência profissional.
            </p>

            {showDevelopmentAccess ? (
              <details className="mt-6 max-w-xl rounded-xl border border-amber-300/15 bg-amber-400/[0.04] p-3 text-xs text-amber-100/80">
                <summary className="cursor-pointer select-none font-semibold uppercase tracking-[0.16em]">
                  Acessos de desenvolvimento
                </summary>
                <div className="mt-3 flex flex-wrap gap-2">
                  {devProfiles.map(([email, name, label]) => (
                    <button
                      key={email}
                      type="button"
                      onClick={() => onDevLogin(email, name)}
                      disabled={loggingInAs !== null}
                      className="rounded-full border border-amber-200/20 bg-white/[0.06] px-3 py-1.5 text-amber-50 transition hover:bg-white/[0.12] disabled:opacity-50"
                    >
                      {loggingInAs === email ? "Entrando…" : `Entrar como ${label}`}
                    </button>
                  ))}
                </div>
              </details>
            ) : null}
          </div>

          <InteractiveDemo />
        </div>
      </section>

      <section id="funcionalidades" className="relative z-10 border-y border-white/[0.07] bg-white/[0.018]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-px px-5 py-4 sm:px-8 md:grid-cols-3 lg:px-12">
          {[
            {
              icon: MessageSquareText,
              title: "Orientação contextual",
              text: "Respostas ligadas ao seu momento da declaração e às fontes disponíveis no sistema.",
            },
            {
              icon: FolderCheck,
              title: "Documentos organizados",
              text: "Envie comprovantes e acompanhe os dados identificados que ainda precisam de revisão.",
            },
            {
              icon: CheckCircle2,
              title: "Progresso visível",
              text: "Veja etapas concluídas, pendências e a próxima ação recomendada no seu painel.",
            },
          ].map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article key={benefit.title} className="flex gap-4 border-white/[0.08] px-2 py-6 md:border-r md:px-6 md:last:border-r-0 lg:px-8">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-400/[0.08] text-emerald-300">
                  <Icon size={23} />
                </span>
                <div>
                  <h2 className="font-semibold text-white">{benefit.title}</h2>
                  <p className="mt-1.5 text-sm leading-6 text-slate-400">{benefit.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="como-funciona" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Como funciona</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Da primeira dúvida à revisão final</h2>
          <p className="mt-4 leading-7 text-slate-400">O DeclarIA reúne sua jornada sem tirar de você a decisão sobre os dados que serão usados.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Converse", "Conte sua dúvida ou o ponto da declaração em que precisa de ajuda."],
            ["02", "Organize", "Envie documentos e confira as informações identificadas pelo sistema."],
            ["03", "Revise", "Acompanhe pendências e valide os dados antes de concluir sua jornada."],
          ].map(([number, title, text]) => (
            <article key={number} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
              <span className="text-sm font-bold text-emerald-300">{number}</span>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button type="button" onClick={onLogin} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 text-sm font-bold text-slate-950 transition hover:bg-emerald-300">
            Começar agora <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.07] px-5 py-7 text-center text-xs leading-5 text-slate-500">
        DeclarIA é uma ferramenta de apoio à organização e revisão. Confira as informações antes do uso fiscal.
      </footer>
    </main>
  );
}
