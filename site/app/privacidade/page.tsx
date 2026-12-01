import type { Metadata } from "next";
import { contato } from "@/content";

export const metadata: Metadata = {
  title: "Aviso de privacidade · Luminé Beauty Club",
  description: "Como o Luminé Beauty Club trata os dados pessoais enviados pelo site (LGPD).",
};

// Aviso de privacidade exigido pela LGPD (Lei 13.709/2018).
// O agendamento é pelo WhatsApp: o site não guarda dados de clientes.
export default function Privacidade() {
  return (
    <main className="pagina-texto">
      <div className="wrap">
        <a className="voltar" href="/">← Voltar ao site</a>
        <p className="sobre">LGPD</p>
        <h1>Aviso de privacidade</h1>
        <p className="nota">Última atualização: novembro de 2026.</p>
        <h2>Dados</h2>
        <p>
          O formulário de agendamento não envia nem guarda o que você preenche. Ele monta a mensagem no seu aparelho e abre o
          WhatsApp da profissional; você decide se envia.
        </p>
        <h2>Cookies</h2>
        <p>Não usamos cookies de rastreamento nem de publicidade.</p>
        <p>O mapa da seção de contato é do Google Maps e segue a política de privacidade do Google.</p>
        <h2>WhatsApp</h2>
        <p>A conversa segue as regras do WhatsApp. Usamos seu nome e número apenas para combinar o atendimento.</p>
        <h2>Responsável e contato</h2>
        <p>
          Luminé Beauty Club, {contato.endereco}, {contato.cidade}. Dúvidas ou pedidos sobre seus dados: WhatsApp ou Instagram{" "}
          <a href={`https://instagram.com/${contato.instagram}`} target="_blank" rel="noopener noreferrer">@{contato.instagram}</a>.
        </p>
      </div>
    </main>
  );
}
