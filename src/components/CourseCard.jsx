import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getSessionUser,
  getSessionUserEmail,
  updateUser,
} from "../utils/auth";

import {
  getCourseProgress,
  setCourseProgress,
} from "../utils/courseProgress";

export default function CourseCard({ id, title, author, progress, tags, mostrarProgresso = true }) {
  const [pct, setPct] = useState(0);

  // usa progresso dinâmico do localStorage
  useEffect(() => {
    const realProgress = getCourseProgress(id, progress);
    const value = Math.max(0, Math.min(100, Math.round(realProgress)));

    setTimeout(() => setPct(value), 50);
  }, [id, progress]);

  const initials = title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  // === FUNÇÃO: CONCLUIR CURSO + SINCRONIZAR PROGRESSO ===
  const concluirCurso = () => {
    const user = getSessionUser();
    const email = getSessionUserEmail();

    if (!user || !email) return;

    // 1 — marca no usuário
    const novosConcluidos = Array.from(
      new Set([...(user.cursosConcluidos || []), id])
    );

    updateUser(email, {
      cursosConcluidos: novosConcluidos,
    });

    // 2 — marca progresso dinâmico
    setCourseProgress(id, 100);

    alert(`Curso "${title}" concluído! Certificado liberado.`);

    // 3 — força atualização da página
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  const realProgress = getCourseProgress(id, progress);

  return (
    <div>
      {/* CARD CLICÁVEL */}
      <Link to={`/curso/${id}`} className="course-card-link">
        <article className="course-card">
          <div className="card-top">
            <div className="card-thumb">{initials}</div>

            <div style={{ flex: 1 }}>
              <h3 className="card-title">{title}</h3>
              <p className="card-sub">por {author}</p>
            </div>
          </div>

          {mostrarProgresso && (
            <div className="card-progress">
              <div className="progress-wrap">
                <div
                  className="progress-bar"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <span className="muted" style={{ fontSize: "0.8rem" }}>
                {pct}% concluído
              </span>
            </div>
          )}

          <div className="tag-row">
            {tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </article>
      </Link>

      {/* BOTÃO DE CONCLUSÃO — FORA DO LINK */}
      {mostrarProgresso && realProgress < 100 && (
        <button
          className="btn btn-primary"
          style={{ marginTop: 10, width: "100%" }}
          onClick={concluirCurso}
        >
          Concluir Curso
        </button>
      )}
    </div>
  );
}
