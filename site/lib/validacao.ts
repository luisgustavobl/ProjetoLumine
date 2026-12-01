// Validação de dados enviados pelo painel.

/** Aceita "(85) 9 9999-9999", "85999999999" ou "+55 85 99999-9999" e devolve "5585999999999". */
export function normalizarTelefone(bruto: string): string | null {
  let digitos = bruto.replace(/\D/g, "");
  if (digitos.length === 12 || digitos.length === 13) {
    if (!digitos.startsWith("55")) return null;
    digitos = digitos.slice(2);
  }
  if (digitos.length !== 10 && digitos.length !== 11) return null; // DDD + 8 ou 9 dígitos
  if (digitos.startsWith("0")) return null;
  return `55${digitos}`;
}
