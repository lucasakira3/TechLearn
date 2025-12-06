// src/pages/Busca.jsx
import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { buscarGeral } from "../utils/search";
import { getSessionUser } from "../utils/auth";
import "../css/busca.css";

export default function Busca() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [resultados, setResultados] = useState({ cursos: [], topicos: [] });
  const usuario = getSessionUser();

  useEffect(() => {
    if (query.trim().length >= 2) {
      const resultados = buscarGeral(query);
      setResultados(resultados);
    } else {
      setResultados({ cursos: [], topicos: [] });
    }
  }, [query]);

  if (!usuario) {
    return (
      <div className="container busca-page">
        <div className="busca-vazio">
          <i className="fas fa-lock"></i>
          <h2>Faça login para pesquisar</h2>
          <p>Você precisa estar logado para usar a busca.</p>
        </div>
      </div>
    );
  }

  const totalResultados = resultados.cursos.length + resultados.topicos.length;

  return (
    <div className="container busca-page">
      <div className="busca-header">
        <h1 className="busca-title">
          <i className="fas fa-search"></i> Resultados da Busca
        </h1>
        {query && (
          <p className="busca-query">
            Pesquisando por: <strong>"{query}"</strong>
          </p>
        )}
        {totalResultados > 0 && (
          <p className="busca-count">
            {totalResultados} resultado{totalResultados > 1 ? "s" : ""} encontrado{totalResultados > 1 ? "s" : ""}
          </p>
        )}
      </div>

      {query.trim().length < 2 ? (
        <div className="busca-vazio">
          <i className="fas fa-search"></i>
          <h2>Digite pelo menos 2 caracteres</h2>
          <p>Use a barra de pesquisa no topo para buscar cursos e tópicos.</p>
        </div>
      ) : totalResultados === 0 ? (
        <div className="busca-vazio">
          <i className="fas fa-search"></i>
          <h2>Nenhum resultado encontrado</h2>
          <p>Tente usar termos diferentes ou verifique a ortografia.</p>
        </div>
      ) : (
        <div className="busca-content">
          {resultados.cursos.length > 0 && (
            <section className="busca-section">
              <h2 className="busca-section-title">
                <i className="fas fa-book"></i> Cursos ({resultados.cursos.length})
              </h2>
              <div className="busca-grid">
                {resultados.cursos.map((curso) => (
                  <Link
                    key={curso.id}
                    to={`/curso/${curso.id}`}
                    className="busca-card"
                  >
                    <div className="busca-card-icon">
                      <i className="fas fa-graduation-cap"></i>
                    </div>
                    <div className="busca-card-content">
                      <h3 className="busca-card-title">{curso.title}</h3>
                      <p className="busca-card-subtitle">por {curso.author}</p>
                      <div className="busca-card-tags">
                        {curso.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="busca-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {resultados.topicos.length > 0 && (
            <section className="busca-section">
              <h2 className="busca-section-title">
                <i className="fas fa-comments"></i> Tópicos do Fórum ({resultados.topicos.length})
              </h2>
              <div className="busca-list">
                {resultados.topicos.map((topico) => (
                  <Link
                    key={topico.id}
                    to={`/forum/topico/${topico.id}`}
                    className="busca-item"
                  >
                    <div className="busca-item-icon">
                      <i className="fas fa-comment-dots"></i>
                    </div>
                    <div className="busca-item-content">
                      <h3 className="busca-item-title">{topico.titulo}</h3>
                      <p className="busca-item-preview">
                        {topico.conteudo.substring(0, 150)}...
                      </p>
                      <div className="busca-item-meta">
                        <span className="busca-item-categoria">{topico.categoria}</span>
                        {topico.tags && topico.tags.length > 0 && (
                          <div className="busca-item-tags">
                            {topico.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="busca-tag-small">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

