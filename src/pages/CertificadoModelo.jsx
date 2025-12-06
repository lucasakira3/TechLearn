import React from "react";
import { useParams } from "react-router-dom";
import { getSessionUser } from "../utils/auth";
import { certificadosDB } from "../assets/certificados";

export default function CertificadoModelo() {
  const { id } = useParams();
  const usuario = getSessionUser();
  const cert = certificadosDB[id];

  if (!cert) {
    return <h2 style={{ padding: 30 }}>Certificado não encontrado.</h2>;
  }

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#e5e5e5",
        padding: "50px 20px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "950px",
          minHeight: "650px",
          background: "#fff",
          borderRadius: "14px",
          border: "6px solid #1b1b1b",
          padding: "50px 70px",
          textAlign: "center",
          boxShadow: "0px 10px 35px rgba(0,0,0,0.20)",
        }}
      >
        {/* Título */}
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "25px",
            letterSpacing: "2px",
            fontWeight: "700",
            color: "#222",
          }}
        >
          CERTIFICADO
        </h1>

        {/* Subtexto */}
        <p
          style={{
            fontSize: "20px",
            color: "#444",
            marginBottom: "15px",
          }}
        >
          Certificamos que
        </p>

        {/* Nome */}
        <h2
          style={{
            fontSize: "30px",
            fontWeight: "700",
            marginBottom: "20px",
            color: "#111",
          }}
        >
          {usuario.nome}
        </h2>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "30px",
            color: "#444",
          }}
        >
          concluiu o curso:
        </p>

        {/* Nome do curso */}
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "600",
            marginBottom: "12px",
            color: "#000",
          }}
        >
          {cert.titulo}
        </h2>

        {/* Carga horária */}
        <p
          style={{
            fontSize: "18px",
            marginBottom: "40px",
            color: "#333",
          }}
        >
          Carga Horária: {cert.cargaHoraria}h
        </p>

        {/* Assinatura */}
        <div style={{ marginTop: "60px" }}>
          <div
            style={{
              width: "220px",
              height: "2px",
              background: "#333",
              margin: "0 auto 8px",
            }}
          ></div>

          <p
            style={{
              fontSize: "16px",
              color: "#444",
            }}
          >
            {cert.assinatura}
          </p>
        </div>
      </div>
    </div>
  );
}
