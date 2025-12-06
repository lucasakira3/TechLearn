import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/Vagas.css";

export default function Vagas() {
  const [filtro, setFiltro] = useState("");

  const vagas = [
    {
      id: "v1",
      titulo: "Desenvolvedor Front-end React",
      empresa: "TechWave",
      tipo: "Remoto",
      tags: ["frontend", "react"],
      compat: 92
    },
    {
      id: "v2",
      titulo: "UI/UX Designer",
      empresa: "Pixel Labs",
      tipo: "Híbrido SP",
      tags: ["ux", "design"],
      compat: 85
    },
    {
      id: "v3",
      titulo: "Fullstack Node/React",
      empresa: "DevHouse",
      tipo: "Remoto",
      tags: ["frontend", "react", "backend"],
      compat: 77
    },
    {
      id: "v4",
      titulo: "Desenvolvedor Mobile Flutter",
      empresa: "AppMasters",
      tipo: "Remoto",
      tags: ["mobile", "flutter", "frontend"],
      compat: 80
    },
    {
      id: "v5",
      titulo: "Analista de Dados Junior",
      empresa: "DataSmart",
      tipo: "Híbrido SP",
      tags: ["dados", "sql", "python"],
      compat: 74
    }
  ];

  const vagasFiltradas = vagas.filter(v =>
    v.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
    v.empresa.toLowerCase().includes(filtro.toLowerCase()) ||
    v.tags.some(t => t.toLowerCase().includes(filtro.toLowerCase()))
  );

  return (
    <div className="container vagas-page">
      <h1 className="vagas-title">Vagas Recomendadas</h1>

      {/* Campo de filtro melhorado visualmente */}
      <input
        type="text"
        className="filtro-input"
        placeholder="Filtrar por nome, empresa ou tag..."
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
        style={{
          width: "100%",
          padding: "14px 18px",
          marginTop: "20px",
          marginBottom: "30px",
          borderRadius: "10px",
          border: "1px solid #444",
          background: "#1d1f27",
          color: "#fff",
          fontSize: "15px",
          outline: "none"
        }}
      />

      <div className="vagas-list">
        {vagasFiltradas.map(v => (
          <div key={v.id} className="vaga-card panel">

            <div className="vaga-info">
              <h3>{v.titulo}</h3>
              <p className="muted">{v.empresa} • {v.tipo}</p>

              <div className="tag-row">
                {v.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="vaga-side">
              <Link
                to={`/vaga/${v.id}`}
                className="btn btn-primary vaga-btn"
              >
                Ver vaga
              </Link>

              <div className="compat-row">
                <div className="compat-bar">
                  <div
                    className="compat-fill"
                    style={{ width: `${v.compat}%` }}
                  ></div>
                </div>
                <span className="compat-num">{v.compat}%</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
