import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import InteractiveDemo from "@/components/landing/InteractiveDemo";

export const metadata: Metadata = {
  title: "Demonstração | DeclarIA",
  description: "Experimente o DeclarIA com exemplos fictícios, sem precisar entrar.",
};

export default function DemonstracaoPage() {
  return (
    <main className="min-h-screen bg-[#04101d] px-5 py-8 text-slate-100 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-emerald-300 hover:text-emerald-100">
          <ArrowLeft size={17} aria-hidden="true" /> Voltar ao início
        </Link>
        <div className="mb-8 mt-6 max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Experimente o DeclarIA</h1>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Escolha um cenário e veja como o DeclarIA ajuda a organizar documentos, tirar dúvidas e revisar sua declaração. Os dados são fictícios e você pode testar sem entrar.
          </p>
        </div>
        <InteractiveDemo />
      </div>
    </main>
  );
}
