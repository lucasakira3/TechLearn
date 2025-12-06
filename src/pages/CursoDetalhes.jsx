// src/pages/CursoDetalhes.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { cursosDB } from "../assets/cursos";

export default function CursoDetalhes() {
  const { id } = useParams();

  // pega o curso certo do banco
  const curso = cursosDB[id];

  // caso não exista o ID → 404 simples
  if (!curso) {
    return (
      <div className="container course-details-page" style={{ padding: 40 }}>
        <h2>Curso não encontrado</h2>
        <Link className="btn btn-primary" to="/cursos">Voltar</Link>
      </div>
    );
  }

  return (
    <div className="container course-details-page">
      <div className="details-header">
        <div>
          <h1 className="details-title">{curso.title}</h1>
          <p className="details-sub">por {curso.author}</p>

          <div className="tag-row">
            {curso.tags.map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="details-progress">
          <p>Progresso:</p>

          <div className="progress-wrap big">
            <div
              className="progress-bar"
              style={{ width: `${curso.progress}%` }}
            />
          </div>

          <span className="muted">{curso.progress}% concluído</span>

          <button className="btn btn-primary details-btn">
            Continuar curso
          </button>
        </div>
      </div>

      <div className="details-description panel">
        <h3>Sobre o curso</h3>
        <p>{curso.description}</p>
        <p className="muted">XP total: <strong>{curso.xp} XP</strong></p>
      </div>

      <div className="details-aulas panel">
        <h3>Módulos e aulas</h3>

        <ul className="lista-aulas">
          {curso.aulas.map(a => (
            <li key={a.id} className="aula-item">
              <div>
                <p className="aula-title">{a.title}</p>
                <span className="muted">{a.dur}</span>
              </div>

              <Link
                className={`aula-btn ${a.done ? "done" : ""}`}
                to={`/curso/${curso.id}/aula/${a.id}`}
              >
                {a.done ? "Concluída" : "Assistir"}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
