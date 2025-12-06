// SidebarAulas.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function SidebarAulas({ curso, aulaAtual }) {
  return (
    <div className="sidebar-aulas">
      <h3 className="sidebar-title">Conteúdo do curso</h3>

      <ul className="sidebar-list">
        {curso.aulas.map(a => {
          const active = a.id.toString() === aulaAtual.toString();

          return (
            <li key={a.id} className={`sidebar-item ${active ? "active" : ""}`}>
              <Link 
                to={`/curso/${curso.id}/aula/${a.id}`}
                className="sidebar-link"
              >
                <span>{a.title}</span>
                <small>{a.dur}</small>
              </Link>

              {a.done && <span className="check">✔</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
