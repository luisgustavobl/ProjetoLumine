import { funcionamento } from "@/content";

// Regras de data e horário usadas pelo formulário de agendamento.

const FUSO = "America/Fortaleza";

/** Data de hoje (AAAA-MM-DD) no fuso de Fortaleza, independente do fuso do servidor. */
export function hojeEmFortaleza(agora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit" }).format(agora);
}

/** Soma dias a uma data AAAA-MM-DD. */
export function somarDias(dataIso: string, dias: number): string {
  const d = new Date(`${dataIso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/** Primeira data que pode ser pedida: amanhã (pedidos para o mesmo dia são pelo WhatsApp). */
export const dataMinima = () => somarDias(hojeEmFortaleza(), 1);
/** Última data que pode ser pedida (agenda aberta para os próximos 3 meses). */
export const dataMaxima = () => somarDias(hojeEmFortaleza(), 90);

export const dataValida = (dataIso: string) => /^\d{4}-\d{2}-\d{2}$/.test(dataIso) && !Number.isNaN(Date.parse(`${dataIso}T12:00:00Z`));

/** Horários de início oferecidos na data (vazio se o salão não abre nesse dia). */
export function horariosDoDia(dataIso: string): string[] {
  if (!dataValida(dataIso)) return [];
  const diaDaSemana = new Date(`${dataIso}T12:00:00Z`).getUTCDay();
  if (funcionamento.diasFechados.includes(diaDaSemana)) return [];
  const horas: string[] = [];
  for (let h = funcionamento.primeiraHora; h <= funcionamento.ultimaHora; h++) horas.push(`${String(h).padStart(2, "0")}:00`);
  return horas;
}
