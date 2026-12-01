import { redirect } from "next/navigation";

// Página inicial do painel: abre direto na aba Fotos.
export default function InicioPainel() {
  redirect("/painel/fotos");
}
