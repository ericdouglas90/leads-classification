import { LeadStatus, LeadTemperature } from "../types";

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

export function temperatureChipClass(temperature: LeadTemperature): string {
  if (temperature === "quente") return "chip chip-hot";
  if (temperature === "morno") return "chip chip-warm";
  return "chip chip-cold";
}

export function statusChipClass(status: LeadStatus): string {
  if (status === "convertido") return "chip border-emerald-400/30 bg-emerald-500/15 text-emerald-200";
  if (status === "perdido") return "chip border-rose-400/30 bg-rose-500/15 text-rose-200";
  if (status === "qualificado") return "chip border-cyan-400/30 bg-cyan-500/15 text-cyan-200";
  return "chip chip-default";
}