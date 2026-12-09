"use client";

import { useState } from "react";
import { Bot, CheckCircle2, FileText, MessageSquareText, Upload } from "lucide-react";

type DemoKey = "document" | "question" | "progress";

const demos: Record<
  DemoKey,
  {
    label: string;
    description: string;
    prompt: string;
    answer: string;
    action: string;
    icon: typeof MessageSquareText;
  }
> = {
  document: {
    label: "Organizar documentos",
    description: "Informe de rendimentos, recibos e comprovantes",
    prompt: "Recebi um informe de rendimentos. O que faço com ele na declaração?",
    answer:
      "Primeiro, confirme o ano-calendário e a fonte pagadora. Depois do envio, o DeclarIA identifica os dados do documento e sinaliza o que precisa da sua revisão.",
    action: "Simular envio do informe",
    icon: FileText,
  },
  question: {
    label: "Tirar dúvidas",
    description: "Orientação contextual com fontes disponíveis",
    prompt: "Uma despesa médica reembolsada pode ser declarada integralmente?",
    answer:
      "O tratamento depende do valor efetivamente pago e do reembolso recebido. Posso ajudar a organizar os valores e mostrar as fontes cadastradas para sua conferência.",
    action: "Ver fontes do exemplo",
    icon: MessageSquareText,
  },
  progress: {
    label: "Acompanhar a declaração",
    description: "Pendências e próximas ações em um só lugar",
    prompt: "O que ainda falta revisar antes de finalizar minha declaração?",
    answer:
      "Há dois itens aguardando sua confirmação: um rendimento e uma despesa. Ao revisar os dados, seu painel atualiza o progresso e indica a próxima etapa.",
    action: "Visualizar pendências",
    icon: CheckCircle2,
  },
};

const outcomes: Record<DemoKey, string> = {
  document: "Informe fictício recebido. Ano-calendário: 2025. Próximo passo: conferir os rendimentos e o imposto retido.",
  question: "Fonte para conferência: orientações da Receita Federal sobre despesas médicas. Neste exemplo, confira a diferença entre o valor pago e o reembolsado.",
  progress: "Pendências do exemplo: confirmar o rendimento informado e conferir o recibo da despesa médica.",
};

export default function InteractiveDemo() {
  const [activeDemo, setActiveDemo] = useState<DemoKey>("document");
  const [showOutcome, setShowOutcome] = useState(false);
  const demo = demos[activeDemo];

  return (
    <div
      id="demonstracao"
      aria-label="Demonstração interativa do DeclarIA"
      className="scroll-mt-24 rounded-[2rem] border border-emerald-300/15 bg-[#071426]/85 p-3 shadow-[0_35px_100px_rgba(0,0,0,0.38)] outline-none ring-emerald-300/40 backdrop-blur-xl focus-visible:ring-2 sm:p-4"
    >
      <div className="rounded-[1.45rem] border border-white/[0.08] bg-gradient-to-br from-[#0b1d31] to-[#071222] p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-200">
            <Bot size={20} className="text-emerald-300" /> Veja o DeclarIA em ação
          </div>
          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-slate-400">
            Simulação
          </span>
        </div>

        <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_17rem]">
          <div className="min-w-0">
            <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-gradient-to-r from-emerald-400 to-teal-300 px-4 py-3.5 text-sm font-medium leading-6 text-slate-950 shadow-[0_12px_30px_rgba(16,185,129,0.15)]">
              {demo.prompt}
            </div>

            <div className="mt-4 max-w-[94%] rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.035] p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300">
                  <Bot size={20} />
                </span>
                <span className="font-semibold text-white">DeclarIA</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{demo.answer}</p>
              <button
                type="button"
                onClick={() => setShowOutcome((visible) => !visible)}
                aria-expanded={showOutcome}
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-400 px-4 text-xs font-bold text-slate-950 transition hover:bg-emerald-300"
              >
                <Upload size={15} /> {showOutcome ? "Ocultar resultado" : demo.action}
              </button>
              {showOutcome ? (
                <p role="status" className="mt-3 rounded-lg bg-emerald-400/10 p-3 text-sm leading-6 text-emerald-100">
                  {outcomes[activeDemo]}
                </p>
              ) : null}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.09] bg-white/[0.035] p-3">
            <div className="px-2 pb-2 text-xs font-semibold text-slate-300">Experimente um fluxo</div>
            <div className="space-y-2" role="list" aria-label="Cenários da demonstração">
              {(Object.entries(demos) as [DemoKey, (typeof demos)[DemoKey]][]).map(([key, item]) => {
                const Icon = item.icon;
                const selected = activeDemo === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setActiveDemo(key);
                      setShowOutcome(false);
                    }}
                    aria-pressed={selected}
                    className={`flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left transition ${
                      selected
                        ? "border-emerald-300/25 bg-emerald-400/10"
                        : "border-transparent bg-white/[0.035] hover:bg-white/[0.07]"
                    }`}
                  >
                    <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${selected ? "bg-emerald-400/15 text-emerald-300" : "bg-white/[0.06] text-slate-300"}`}>
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-white">{item.label}</span>
                      <span className="mt-1 block text-[11px] leading-4 text-slate-400">{item.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
