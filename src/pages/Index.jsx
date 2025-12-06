// src/pages/index.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getSessionUser, getSessionUserEmail } from "../utils/auth";
import CourseCard from "../components/CourseCard";
import { cursosDB } from "../assets/cursos";
import LandingPage from "./LandingPage";
import {
  obterUltimasAulas,
  calcularXPTotal,
  calcularNivel,
  obterCursosAtivos
} from "../utils/userProgress";
import { getCourseProgress } from "../utils/courseProgress";

export default function IndexPage() {
  const usuario = getSessionUser();
  const [ultimasAulas, setUltimasAulas] = useState([]);
  const [xpTotal, setXpTotal] = useState(0);
  const [nivel, setNivel] = useState(1);
  const [cursosAtivos, setCursosAtivos] = useState([]);
  const mostrarProgresso = !!usuario;

  // Se não estiver logado, mostrar landing page
  if (!usuario) {
    return <LandingPage />;
  }

  useEffect(() => {
    const email = getSessionUserEmail();
    if (!email) return;

    // Carregar últimas aulas
    const aulas = obterUltimasAulas();
    setUltimasAulas(aulas);

    // Calcular XP e nível
    const xp = calcularXPTotal(email);
    setXpTotal(xp);
    setNivel(calcularNivel(xp));

    // Carregar cursos ativos
    const ativos = obterCursosAtivos(email);
    setCursosAtivos(ativos);
  }, [usuario?.email]);

  // Pega todos os cursos do banco oficial
  const courses = Object.values(cursosDB);

  // Filtra apenas os cursos ATIVOS (progress < 100) do usuário
  const activeCourses = cursosAtivos.length > 0
    ? cursosAtivos
    : courses.filter(c => {
      const progress = getCourseProgress(c.id, 0);
      return progress > 0 && progress < 100;
    });

  // Mostra até 6 cursos ativos no painel
  const visibleCourses = activeCourses.slice(0, 6);

  return (
    <div className="index-page container home-page" style={{ marginTop: 20 }}>
      {/* HERO */}
      <section className="hero" aria-label="Hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="h-eyebrow">Techlearn</div>
            <h1 className="hero-title">Construa seu caminho — aprenda, ensine e participe</h1>
            <p className="hero-desc">
              Compartilhe trilhas, crie cursos e ganhe XP. Gamificação para manter o ritmo e transformar seu aprendizado em progresso real.
            </p>

            <div className="hero-ctas" style={{ marginTop: 12 }}>
              <button className="btn btn-primary">Começar agora</button>
              <Link to="/cursos" className="btn btn-ghost" style={{ marginLeft: 8 , fontSize: 13, color: "red"}}>Explorar cursos</Link>
            </div>

            <div className="hero-stats" style={{ marginTop: 16 }}>
              <div className="hero-stat">1.2k+ Usuários ativos</div>
              <div className="hero-stat">420 Cursos</div>
              <div className="hero-stat">85 Trilhas</div>
            </div>
          </div>

          <aside className="hero-right" aria-hidden>
            <div className="hero-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong style={{ display: "block" }}>Sua jornada</strong>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>
                    Continue de onde parou e ganhe XP por cada aula concluída.
                  </div>
                </div>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>Nível {nivel}</div>
              </div>

              <div style={{ marginTop: 12 }}>
                <div className="progress-compact" aria-hidden>
                  <div className="progress-compact-bar" style={{ width: "37%" }} />
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button className="btn">Continuar</button>
                <button className="btn btn-ghost">Ver progresso</button>
              </div>
            </div>

            <div className="hero-card" style={{ marginTop: 10 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 12,
                  background: "linear-gradient(135deg,#7b6ef6,#44d5ff)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontWeight: 800
                }}>
                  XP
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>Total XP</div>
                  <div style={{ color: "var(--muted)" }}>{xpTotal.toLocaleString()} XP</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* MAIN GRID */}
      <div className="main-grid" style={{ marginTop: 28 }}>
        <main className="main-col">

          {/* Cursos em Andamento (Corrigido o filtro) */}
          <section className="cards-panel panel home-latest-panel">
            <div className="section-head">
              <h3 className="section-title">Cursos em Andamento</h3>
              <Link className="muted" to="/cursos">Ver todos</Link>
            </div>

            <div className="home-latest" style={{ marginTop: 8 }}>
              <div className="latest-grid">

                {visibleCourses.map(c => (
                  <article key={c.id} className="latest-item">

                    <Link to={`/curso/${c.id}`} style={{ display: "contents" }}>
                      <div className="latest-thumb">
                        {c.title.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase()}
                      </div>

                      <div className="latest-info">
                        <h4 className="latest-title">{c.title}</h4>
                        <div className="latest-sub">por <span className="muted">{c.author}</span></div>

                        {mostrarProgresso && (
                          <div className="latest-progress-row">
                            <div className="progress-wrap small">
                              <div className="progress-bar" style={{ width: `${getCourseProgress(c.id, 0)}%` }} />
                            </div>
                            <div className="latest-pct muted">{getCourseProgress(c.id, 0)}%</div>
                          </div>
                        )}

                        <div className="latest-tags">
                          {c.tags.map(t => <span key={t} className="tag">{t}</span>)}
                        </div>
                      </div>
                    </Link>

                  </article>
                ))}

              </div>
            </div>
          </section>

          {/* Últimas Aulas Acessadas (Feature 2.1) */}
          <section className="panel" style={{ marginTop: 18 }}>
            <div className="section-head">
              <h3 className="section-title">Últimas Aulas Acessadas</h3>
              <Link className="muted" to="/perfil">Ver progresso</Link>
            </div>
            <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
              {ultimasAulas.length > 0 ? (
                ultimasAulas.map((l, idx) => (
                  <li
                    key={`${l.cursoId}-${l.aulaId}-${idx}`}
                    style={{
                      padding: "10px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <div>
                      <strong style={{ display: "block" }}>{l.aulaTitulo}</strong>
                      <span className="muted" style={{ fontSize: "0.9rem" }}>Curso: {l.cursoTitulo}</span>
                    </div>
                    <Link to={l.url} className="btn btn-ghost" style={{ padding: "6px 12px" }}>
                      Continuar ({l.progress}%)
                    </Link>
                  </li>
                ))
              ) : (
                <li style={{ padding: "20px 0", textAlign: "center", color: "var(--muted)" }}>
                  Nenhuma aula acessada ainda
                </li>
              )}
            </ul>
          </section>

          {/* Criar curso */}
          <section className="panel create-panel" style={{ marginTop: 18 }}>
            <h3>Crie seu primeiro curso</h3>
            <p className="muted">Editor simples com módulos e aulas — compartilhe conhecimento.</p>
            <button className="btn btn-primary" style={{ marginTop: 12 }}>Criar curso</button>
          </section>

        </main>

        {/* SIDEBAR */}
        <aside className="side-col">
          <div className="panel">
            <h4>Leaderboard</h4>
            <ul className="leaderboard">
              <li><strong>Akira</strong><span className="muted"> 3200 XP</span></li>
              <li><span>Maria</span><span className="muted"> 2980 XP</span></li>
              <li><span>João</span><span className="muted"> 2760 XP</span></li>
            </ul>
          </div>

          <div className="panel" style={{ marginTop: 12 }}>
            <h4>Trilhas recomendadas</h4>
            <ul style={{ color: "var(--muted)" }}>
              <li>Front-end Moderno</li>
              <li>Back-end Node.js</li>
              <li>Design & UX</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}