// src/components/SearchBar.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { buscarGeral } from "../utils/search";
import "../css/search.css";

export default function SearchBar() {
  const [termo, setTermo] = useState("");
  const [resultados, setResultados] = useState(null);
  const [mostrarResultados, setMostrarResultados] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    if (termo.trim().length >= 2) {
      const resultados = buscarGeral(termo);
      setResultados(resultados);
      setMostrarResultados(true);
    } else {
      setResultados(null);
      setMostrarResultados(false);
    }
  }, [termo]);

  // Fechar resultados ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target) &&
        resultsRef.current &&
        !resultsRef.current.contains(event.target)
      ) {
        setMostrarResultados(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (termo.trim().length >= 2) {
      navigate(`/busca?q=${encodeURIComponent(termo.trim())}`);
      setMostrarResultados(false);
      setTermo("");
    }
  };

  const handleResultadoClick = (tipo, id) => {
    if (tipo === "curso") {
      navigate(`/curso/${id}`);
    } else if (tipo === "topico") {
      navigate(`/forum/topico/${id}`);
    }
    setMostrarResultados(false);
    setTermo("");
  };

  return (
    <div className="search-container" ref={searchRef}>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            placeholder="Pesquisar cursos, tópicos..."
            className="search-input"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            onFocus={() => {
              if (termo.trim().length >= 2 && resultados) {
                setMostrarResultados(true);
              }
            }}
          />
          {termo && (
            <button
              type="button"
              className="search-clear"
              onClick={() => {
                setTermo("");
                setResultados(null);
                setMostrarResultados(false);
              }}
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
      </form>

      {mostrarResultados && resultados && (
        <div className="search-results" ref={resultsRef}>
          {resultados.cursos.length > 0 && (
            <div className="search-section">
              <div className="search-section-title">
                <i className="fas fa-book"></i> Cursos
              </div>
              {resultados.cursos.map((curso) => (
                <div
                  key={curso.id}
                  className="search-result-item"
                  onClick={() => handleResultadoClick("curso", curso.id)}
                >
                  <div className="search-result-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div className="search-result-content">
                    <div className="search-result-title">{curso.title}</div>
                    <div className="search-result-subtitle">
                      por {curso.author}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {resultados.topicos.length > 0 && (
            <div className="search-section">
              <div className="search-section-title">
                <i className="fas fa-comments"></i> Tópicos do Fórum
              </div>
              {resultados.topicos.map((topico) => (
                <div
                  key={topico.id}
                  className="search-result-item"
                  onClick={() => handleResultadoClick("topico", topico.id)}
                >
                  <div className="search-result-icon">
                    <i className="fas fa-comment-dots"></i>
                  </div>
                  <div className="search-result-content">
                    <div className="search-result-title">{topico.titulo}</div>
                    <div className="search-result-subtitle">
                      {topico.categoria}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {resultados.cursos.length === 0 && resultados.topicos.length === 0 && (
            <div className="search-empty">
              <i className="fas fa-search"></i>
              <p>Nenhum resultado encontrado</p>
            </div>
          )}

          <div className="search-footer">
            <button
              className="search-view-all"
              onClick={handleSubmit}
            >
              Ver todos os resultados
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

