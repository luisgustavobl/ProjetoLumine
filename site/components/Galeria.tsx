"use client";

import { useMemo, useState } from "react";
import type { FotoGaleria } from "@/lib/tipos";
import { atributosFoto } from "@/lib/util";
import Lightbox from "./Lightbox";

type Pessoa = { id: string; nome: string };

const FOTOS_FECHADA = 12; // quantas fotos aparecem antes de "Ver todas"

// Mosaico com filtros. Fechado, mostra as primeiras fotos com degradê e o botão "Ver todas".
// Os filtros são montados a partir das profissionais: quem for cadastrada no painel ganha um botão.
export default function Galeria({ fotos, profissionais }: { fotos: FotoGaleria[]; profissionais: Pessoa[] }) {
  const [filtro, setFiltro] = useState("todos");
  const [expandida, setExpandida] = useState(false);
  const [aberta, setAberta] = useState<number | null>(null);

  // "Tudo", um botão por profissional que tem foto na galeria (primeiro nome) e "Espaço".
  const filtros = [
    { id: "todos", rotulo: "Tudo" },
    ...profissionais.filter((p) => fotos.some((f) => f.categoria === p.id)).map((p) => ({ id: p.id, rotulo: p.nome.split(" ")[0] })),
    { id: "geral", rotulo: "Espaço" },
  ];

  // A categoria de cada foto é o id da profissional ou "geral" (fotos do espaço).
  const lista = useMemo(() => (filtro === "todos" ? fotos : fotos.filter((f) => f.categoria === filtro)), [filtro, fotos]);

  const temMais = lista.length > FOTOS_FECHADA;
  const visiveis = expandida ? lista : lista.slice(0, FOTOS_FECHADA);

  const escolher = (id: string) => {
    setFiltro(id);
    setExpandida(false);
  };

  return (
    <>
      <div className="chips" role="group" aria-label="Filtrar galeria">
        {filtros.map((f) => (
          <button key={f.id} className="chip" type="button" aria-pressed={filtro === f.id} onClick={() => escolher(f.id)}>
            {f.rotulo}
          </button>
        ))}
      </div>
      <div className={`gal-box${expandida || !temMais ? " aberta" : ""}`}>
        <div className="galeria">
          {visiveis.map((f, i) => (
            <button key={f.id} type="button" onClick={() => setAberta(i)} aria-label={`Ampliar: ${f.legenda}`}>
              <img {...atributosFoto(f, "(max-width:600px) 48vw, 280px")} alt={f.legenda} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
      {temMais && (
        <div className="mais">
          <button
            className="botao botao--linha"
            type="button"
            aria-expanded={expandida}
            onClick={() => {
              if (expandida) document.getElementById("galeria")?.scrollIntoView({ behavior: "smooth" });
              setExpandida(!expandida);
            }}
          >
            {expandida ? "Mostrar menos" : `Ver todas as fotos (${lista.length})`}
          </button>
        </div>
      )}
      <Lightbox fotos={lista} inicio={aberta} aoFechar={() => setAberta(null)} />
    </>
  );
}
