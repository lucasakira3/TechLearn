// src/pages/Forum.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getTopicos, categorias } from "../assets/forum";
import { getEmailFromAutor } from "../utils/initUsers";
import "../css/forum.css";

export default function Forum() {
  const navigate = useNavigate();
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [ordenacao, setOrdenacao] = useState("recente");
  const [topicos, setTopicos] = useState([]);

  useEffect(() => {
    const topicosFiltrados = getTopicos(categoriaSelecionada, ordenacao);
    setTopicos(topicosFiltrados);
  }, [categoriaSelecionada, ordenacao]);


  const formatarData = (dataISO) => {
    const data = new Date(dataISO);
    const agora = new Date();
    const diffMs = agora - data;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins} min atrás`;
    } else if (diffHours < 24) {
      return `${diffHours} ${diffHours === 1 ? "hora" : "horas"} atrás`;
    } else if (diffDays < 7) {
      return `${diffDays} ${diffDays === 1 ? "dia" : "dias"} atrás`;
    } else {
      return data.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
    }
  };

  return (
    <div className="container forum-page">
      <div className="forum-header">
        <div>
          <h1 className="page-title">💬 Comunidade</h1>
          <p className="page-subtitle">Compartilhe conhecimento, tire dúvidas e conecte-se com outros desenvolvedores</p>
        </div>
        <Link to="/forum/criar" className="btn btn-primary">
          + Criar Tópico
        </Link>
      </div>

      {/* FILTROS E ORDENAÇÃO */}
      <div className="forum-filtros">
        <div className="filtros-categorias">
          {categorias.map(cat => (
            <button
              key={cat}
              className={`filtro-btn ${categoriaSelecionada === cat ? "ativo" : ""}`}
              onClick={() => setCategoriaSelecionada(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="ordenacao-select">
          <label htmlFor="ordenacao">Ordenar por:</label>
          <select
            id="ordenacao"
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value)}
            className="select-ordenacao"
          >
            <option value="recente">Mais recente</option>
            <option value="votado">Mais votado</option>
            <option value="comentado">Mais comentado</option>
          </select>
        </div>
      </div>

      {/* LISTA DE TÓPICOS */}
      <div className="topicos-lista">
        {topicos.length > 0 ? (
          topicos.map(topico => (
            <div
              key={topico.id}
              className={`topico-card ${topico.fixado ? "fixado" : ""}`}
              onClick={() => navigate(`/forum/topico/${topico.id}`)}
            >
              <div className="topico-header">
                <div
                  className="topico-autor"
                  onClick={(e) => {
                    e.stopPropagation(); // Impede que o click no card seja acionado
                    const emailAutor = getEmailFromAutor(topico.autor);
                    if (emailAutor) {
                      navigate(`/forum/perfil/${emailAutor}`);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="avatar">{topico.autor.avatar}</div>
                  <div>
                    <p className="autor-nome">{topico.autor.nome}</p>
                    <span className="topico-data">{formatarData(topico.data)}</span>
                  </div>
                </div>
                <div className="topico-badges">
                  {topico.fixado && (
                    <span className="badge-fixado">📌 Fixado</span>
                  )}
                  <span className={`categoria-badge categoria-${topico.categoria.toLowerCase()}`}>
                    {topico.categoria}
                  </span>
                </div>
              </div>

              <h3 className="topico-titulo">{topico.titulo}</h3>
              
              <p className="topico-conteudo">
                {topico.conteudo.length > 150
                  ? `${topico.conteudo.substring(0, 150)}...`
                  : topico.conteudo}
              </p>

              {topico.imagem && (
                <div className="topico-imagem-preview">
                  <img src={topico.imagem} alt="Preview" />
                </div>
              )}

              <div className="topico-tags">
                {topico.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <div className="topico-stats">
                <div className="stat-item">
                  <span className="stat-icon">👍</span>
                  <span>{topico.curtidas}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">💬</span>
                  <span>{topico.comentarios}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">👁️</span>
                  <span>{topico.visualizacoes}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="topicos-vazio">
            <p>Nenhum tópico encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

