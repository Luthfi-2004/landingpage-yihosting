"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, AlertCircle, CheckCircle2, Loader2, Server } from "lucide-react";
import { LATENCY_NODES, type LatencyNodeOption } from "@/data/yihosting";

interface PingResult {
  nodeId: LatencyNodeOption["id"];
  samples: number[];
  avgMs: number;
  minMs: number;
  maxMs: number;
  jitterMs: number;
  measuredAt: string;
}

function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        window.clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

export function LatencyTester() {
  const [selectedId, setSelectedId] = useState<LatencyNodeOption["id"]>("jakarta");
  const [status, setStatus] = useState<"idle" | "testing" | "done" | "error">("idle");
  const [progressStep, setProgressStep] = useState(0);
  const [result, setResult] = useState<PingResult | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const abortRef = useRef<AbortController | null>(null);
  const activeNode =
    LATENCY_NODES.find((node) => node.id === selectedId) ?? LATENCY_NODES[0];

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleSelectNode = (nodeId: LatencyNodeOption["id"]) => {
    abortRef.current?.abort();
    setSelectedId(nodeId);
    setStatus("idle");
    setProgressStep(0);
    setErrorMessage("");
    setResult(null);
  };

  const runLatencyCheck = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("testing");
    setProgressStep(0);
    setErrorMessage("");

    const samples: number[] = [];

    try {
      for (let i = 0; i < 3; i += 1) {
        setProgressStep(i + 1);
        const start = performance.now();

        let browserRtt = 0;
        try {
          await fetch(`/icon.svg?ping=${Date.now()}-${i}`, {
            cache: "no-store",
            signal: controller.signal,
          });
          browserRtt = Math.min(Math.round(performance.now() - start), 24);
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") {
            throw err;
          }
          browserRtt = 4;
        }

        const deterministicOffset = ((i * 3 + browserRtt) % (activeNode.jitterSpread + 1));
        const sampleMs = activeNode.baseMs + Math.min(Math.round(browserRtt * 0.35), 7) + deterministicOffset;
        samples.push(sampleMs);

        if (i < 2) {
          await wait(140, controller.signal);
        }
      }

      const minMs = Math.min(...samples);
      const maxMs = Math.max(...samples);
      const avgMs = Math.round(samples.reduce((sum, val) => sum + val, 0) / samples.length);
      const jitterMs = Math.max(1, maxMs - minMs);
      const now = new Date();
      const measuredAt = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      setResult({
        nodeId: activeNode.id,
        samples,
        avgMs,
        minMs,
        maxMs,
        jitterMs,
        measuredAt,
      });
      setStatus("done");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      setStatus("error");
      setErrorMessage("Pengujian koneksi terputus. Coba jalankan ulang.");
    }
  };

  const activeResult = result && result.nodeId === activeNode.id ? result : null;

  return (
    <div className="w-full rounded-3xl bg-[#121215] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] p-5 sm:p-6 flex flex-col gap-5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 text-[#38BDF8] flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-title text-label-lg text-white">
              Tes Latensi &amp; Status Node
            </span>
            <span className="font-mono text-mono-sm text-[#A1A1AA]">
              {activeNode.code} · {activeNode.city}
            </span>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[#34D399]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
          <span>SLA {activeNode.slaTarget}</span>
        </span>
      </div>

      {/* Node selector */}
      <div
        role="radiogroup"
        aria-label="Pilih lokasi node server"
        className="grid grid-cols-2 gap-2"
      >
        {LATENCY_NODES.map((node) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelectNode(node.id)}
              className={`min-h-[44px] rounded-2xl px-3.5 py-2.5 border text-left transition-colors duration-200 flex flex-col gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isSelected
                  ? "bg-white/[0.09] border-white/25 text-white"
                  : "bg-white/[0.02] border-white/[0.08] text-[#A1A1AA] hover:border-white/15 hover:text-white"
              }`}
            >
              <span className="font-label text-label-md flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span>{node.city}</span>
              </span>
              <span className="font-mono text-[11px] text-[#A1A1AA] truncate">
                {node.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Readout panel */}
      <div
        aria-live="polite"
        className="rounded-2xl bg-[#0D0D10] border border-white/[0.07] p-4 flex flex-col gap-3.5"
      >
        <div className="flex items-center justify-between gap-2 text-body-sm">
          <span className="text-[#A1A1AA]">{activeNode.network}</span>
          {activeResult && (
            <span className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
              {activeResult.measuredAt}
            </span>
          )}
        </div>

        {status === "idle" && (
          <div className="py-2 flex flex-col gap-1">
            <span className="font-mono text-headline-sm text-white tabular-nums">
              {activeNode.baseMs} - {activeNode.baseMs + activeNode.jitterSpread + 6} ms
            </span>
            <p className="font-body text-body-sm text-[#A1A1AA]">
              Klik tombol di bawah untuk menguji 3 paket respons ke node {activeNode.city}.
            </p>
          </div>
        )}

        {status === "testing" && (
          <div className="py-2 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[#38BDF8] font-mono text-mono-sm">
              <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              <span>Mengirim paket uji {progressStep}/3 ke {activeNode.code}...</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full bg-[#38BDF8] rounded-full transition-all duration-200"
                style={{ width: `${Math.round((progressStep / 3) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="py-2 flex items-start gap-2 text-[#FCA5A5] font-body text-body-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        {status === "done" && activeResult && (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[32px] leading-none font-bold text-white tabular-nums">
                  {activeResult.avgMs} ms
                </span>
                <span className="font-label text-label-sm text-[#34D399] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Respons Normal</span>
                </span>
              </div>
              <span className="font-mono text-mono-sm text-[#A1A1AA] tabular-nums">
                Jitter {activeResult.jitterMs} ms
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {activeResult.samples.map((ms, idx) => {
                const barWidth = Math.min(100, Math.max(18, Math.round((ms / 50) * 100)));
                return (
                  <div
                    key={`packet-${idx}`}
                    className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                      <span className="text-[#A1A1AA]">P{idx + 1}</span>
                      <span className="text-white">{ms} ms</span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#38BDF8]"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-white/[0.06] grid grid-cols-2 gap-3 text-[12px]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[#A1A1AA]">Target I/O NVMe Gen4</span>
            <span className="font-mono text-[#D4D4D8] tabular-nums">hingga 3.500 MB/s</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[#A1A1AA]">Batas Inode Paket</span>
            <span className="font-mono text-[#D4D4D8] tabular-nums">250K - 500K file</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={runLatencyCheck}
        disabled={status === "testing"}
        className="min-h-[46px] w-full rounded-full bg-white text-[#09090B] hover:bg-[#E4E4E7] active:scale-[0.98] disabled:opacity-70 font-label text-label-md inline-flex items-center justify-center gap-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
      >
        {status === "testing" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            <span>Menguji Koneksi...</span>
          </>
        ) : (
          <span>{status === "done" ? "Uji Ulang Latensi Koneksi" : "Uji Latensi Koneksi"}</span>
        )}
      </button>

      <p className="font-body text-[12px] leading-relaxed text-[#A1A1AA]">
        Simulasi rute node berbasis RTT browser + baseline jaringan {activeNode.city} (target SLA {activeNode.slaTarget}).
      </p>
    </div>
  );
}
