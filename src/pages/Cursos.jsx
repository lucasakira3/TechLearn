// src/pages/Cursos.jsx
import React, { useState } from "react";
import CourseCard from "../components/CourseCard";
import { cursosDB } from "../assets/cursos";

import { getCourseProgress } from "../utils/courseProgress";
import { getSessionUser } from "../utils/auth";

export default function CursosPage() {
  const usuario = getSessionUser();
  
  // Se não estiver logado, mostrar apenas cursos sem progresso
  const mostrarProgresso = !!usuario;

  // pega os cursos originais estáticos
  const allCourses = Object.values(cursosDB);

  // abas
  const [activeTab, setActiveTab] = useState("active");

  // filtro por categoria
  const [selectedTag, setSelectedTag] = useState("all");

  // gera lista de categorias automaticamente
  const allTags = ["all", ...new Set(allCourses.flatMap((c) => c.tags))];

  // === CORE: usar progresso dinâmico REAL ===
  const activeCourses = mostrarProgresso 
    ? allCourses.filter((c) => getCourseProgress(c.id, 0) < 100)
    : allCourses; // Se não logado, mostra todos como disponíveis

  const completedCourses = mostrarProgresso
    ? allCourses.filter((c) => getCourseProgress(c.id, 0) === 100)
    : [];

  const filteredByTab =
    activeTab === "active" ? activeCourses : completedCourses;

  const visibleCourses = filteredByTab.filter((c) =>
    selectedTag === "all" ? true : c.tags.includes(selectedTag)
  );

  return (
    <div className="container courses-page" style={{ marginTop: "40px" }}>
      <h2 className="page-title" style={{ marginBottom: 18 }}>
        Meus Cursos
      </h2>

      {/* ABAS */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <button
          className={
            activeTab === "active" ? "btn btn-primary" : "btn btn-ghost"
          }
          onClick={() => setActiveTab("active")}
        >
          Cursos Ativos ({activeCourses.length})
        </button>

        <button
          className={
            activeTab === "completed" ? "btn btn-primary" : "btn btn-ghost"
          }
          onClick={() => setActiveTab("completed")}
        >
          Cursos Concluídos ({completedCourses.length})
        </button>
      </div>

      {/* FILTRO POR TAG */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        {allTags.map((tag) => (
          <button
            key={tag}
            className={selectedTag === tag ? "btn btn-primary" : "btn btn-ghost"}
            onClick={() => setSelectedTag(tag)}
            style={{ textTransform: "capitalize" }}
          >
            {tag === "all" ? "Todas" : tag}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="course-grid">
        {visibleCourses.length > 0 ? (
          visibleCourses.map((c) => (
            <CourseCard
              key={c.id}
              id={c.id}
              title={c.title}
              author={c.author}
              progress={mostrarProgresso ? getCourseProgress(c.id, 0) : 0} // 0 se não logado
              tags={c.tags}
              mostrarProgresso={mostrarProgresso}
            />
          ))
        ) : (
          <p
            className="muted"
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "40px",
            }}
          >
            Nenhum curso encontrado nesta categoria.
          </p>
        )}
      </div>
    </div>
  );
}
