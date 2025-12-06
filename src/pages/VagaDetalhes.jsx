import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { vagasDB } from "../assets/vagas";

export default function VagaDetalhes() {
  const { id } = useParams();
  const vaga = vagasDB[id];

  const [showModal, setShowModal] = useState(false);
  const [file, setFile] = useState(null);
  const [feedback, setFeedback] = useState("");

  if (!vaga) {
    return (
      <div className="container" style={{ padding: "40px 0" }}>
        <h2>Vaga não encontrada</h2>
        <Link className="btn btn-primary" to="/vagas">
          Voltar
        </Link>
      </div>
    );
  }

  const handleFileChange = (e) => {
    const uploaded = e.target.files[0];
    if (uploaded && uploaded.type !== "application/pdf") {
      setFeedback("Por favor, envie um arquivo PDF.");
      setFile(null);
      return;
    }
    setFeedback("");
    setFile(uploaded);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file) {
      setFeedback("Selecione um arquivo PDF antes de enviar.");
      return;
    }

    // MOCK
    setFeedback("Currículo enviado com sucesso! ✔");
    setTimeout(() => setShowModal(false), 1500);
  };

  return (
    <div
      className="container vaga-details-page"
      style={{ paddingTop: 40, paddingBottom: 60 }}
    >
      {/* ---------- CABEÇALHO + BOTÃO ---------- */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <h1 className="details-title" style={{ marginBottom: 5 }}>
            {vaga.title}
          </h1>
          <p className="details-sub">
            {vaga.empresa} • {vaga.local}
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
          style={{ height: 42 }}
        >
          Aplicar para a Vaga
        </button>
      </div>

      {/* ---------- DESCRIÇÃO ---------- */}
      <div className="panel" style={{ marginBottom: 30 }}>
        <h3 style={{ marginTop: 0 }}>Sobre a vaga</h3>
        <p className="muted">{vaga.descricao}</p>
      </div>

      {/* ---------- ATRIBUIÇÕES ---------- */}
      <div className="panel" style={{ marginBottom: 30 }}>
        <h3>Atribuições</h3>
        <ul>
          {vaga.atribuicoes.map((item, index) => (
            <li key={index} style={{ marginBottom: 6 }}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- REQUISITOS ---------- */}
      <div className="panel" style={{ marginBottom: 30 }}>
        <h3>Requisitos</h3>
        <ul>
          {vaga.requisitos.map((item, index) => (
            <li key={index} style={{ marginBottom: 6 }}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- DESEJÁVEIS ---------- */}
      {vaga.desejaveis && vaga.desejaveis.length > 0 && (
        <div className="panel" style={{ marginBottom: 30 }}>
          <h3>Diferenciais</h3>
          <ul>
            {vaga.desejaveis.map((item, index) => (
              <li key={index} style={{ marginBottom: 6 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ---------- BENEFÍCIOS ---------- */}
      <div className="panel" style={{ marginBottom: 40 }}>
        <h3>Benefícios</h3>
        <ul>
          {vaga.beneficios.map((item, index) => (
            <li key={index} style={{ marginBottom: 6 }}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- BOTÃO VOLTAR ---------- */}
      <div>
        <Link className="btn btn-ghost" to="/vagas">
          ← Voltar
        </Link>
      </div>

      {/* ---------- MODAL DE ENVIO ---------- */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            className="panel"
            style={{
              width: "420px",
              padding: 25,
              borderRadius: 12,
              background: "var(--panel)",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 10 }}>
              Enviar Currículo
            </h3>

            <form onSubmit={handleSubmit}>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="search"
                style={{ padding: 10 }}
              />

              {file && (
                <p
                  style={{
                    marginTop: 10,
                    fontSize: 13,
                    color: "var(--accent-cyan)",
                  }}
                >
                  Arquivo selecionado: {file.name}
                </p>
              )}

              {feedback && (
                <p style={{ marginTop: 12, color: "var(--accent-cyan)" }}>
                  {feedback}
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                <button className="btn btn-primary" type="submit">
                  Enviar
                </button>

                <button
                  className="btn btn-ghost"
                  type="button"
                  onClick={() => setShowModal(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
