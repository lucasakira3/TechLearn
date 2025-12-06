// src/pages/TodasNotificacoes.jsx
import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  obterNotificacoes, 
  marcarComoLida, 
  marcarTodasComoLidas,
  removerNotificacao,
  contarNotificacoesNaoLidas 
} from "../utils/notificacoes";
import { getSessionUser } from "../utils/auth";
import "../css/todas-notificacoes.css";

export default function TodasNotificacoes() {
  const navigate = useNavigate();
  const [notificacoes, setNotificacoes] = useState([]);
  const [naoLidas, setNaoLidas] = useState(0);
  const [filtro, setFiltro] = useState("todas"); // todas, nao-lidas, lidas
  const usuario = getSessionUser();

  const carregarNotificacoes = React.useCallback(() => {
    if (!usuario || !usuario.email) return;
    
    const todas = obterNotificacoes(usuario.email);
    const naoLidasCount = contarNotificacoesNaoLidas(usuario.email);
    
    // Ordenar por data (mais recentes primeiro)
    const ordenadas = todas.sort((a, b) => new Date(b.data) - new Date(a.data));
    
    // Aplicar filtro
    let filtradas = ordenadas;
    if (filtro === "nao-lidas") {
      filtradas = ordenadas.filter(n => !n.lida);
    } else if (filtro === "lidas") {
      filtradas = ordenadas.filter(n => n.lida);
    }
    
    setNotificacoes(filtradas);
    setNaoLidas(naoLidasCount);
  }, [usuario, filtro]);

  useEffect(() => {
    if (!usuario) {
      navigate('/login');
      return;
    }
    carregarNotificacoes();
  }, [usuario, navigate, carregarNotificacoes]);

  const handleMarcarComoLida = (id) => {
    if (!usuario || !usuario.email) return;
    marcarComoLida(id, usuario.email);
    carregarNotificacoes();
  };

  const handleMarcarTodasComoLidas = () => {
    if (!usuario || !usuario.email) return;
    marcarTodasComoLidas(usuario.email);
    carregarNotificacoes();
  };

  const handleRemover = (id) => {
    if (!usuario || !usuario.email) return;
    removerNotificacao(id, usuario.email);
    carregarNotificacoes();
  };

  const handleClicarNotificacao = (notificacao) => {
    if (!notificacao.lida) {
      handleMarcarComoLida(notificacao.id);
    }
    navigate(`/forum/topico/${notificacao.topicoId}`);
  };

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
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
  };

  const getIcone = (tipo) => {
    switch (tipo) {
      case "resposta_post":
        return <i className="fas fa-comment"></i>;
      case "marcacao":
        return <i className="fas fa-at"></i>;
      case "topico_seguido":
        return <i className="fas fa-bullhorn"></i>;
      default:
        return <i className="fas fa-bell"></i>;
    }
  };

  if (!usuario) {
    return null;
  }

  return (
    <div className="container todas-notificacoes-page">
      <Link to="/forum" className="btn btn-ghost back-link">
        ← Voltar ao Fórum
      </Link>

      <div className="notificacoes-header-page">
        <div>
          <h1 className="page-title">🔔 Notificações</h1>
          <p className="page-subtitle">
            {naoLidas > 0 
              ? `${naoLidas} notificação${naoLidas > 1 ? 'ões' : ''} não lida${naoLidas > 1 ? 's' : ''}`
              : 'Todas as notificações foram lidas'}
          </p>
        </div>
        {notificacoes.length > 0 && naoLidas > 0 && (
          <button
            className="btn btn-primary"
            onClick={handleMarcarTodasComoLidas}
          >
            Marcar todas como lidas
          </button>
        )}
      </div>

      {/* FILTROS */}
      <div className="notificacoes-filtros">
        <button
          className={`filtro-btn ${filtro === "todas" ? "ativo" : ""}`}
          onClick={() => setFiltro("todas")}
        >
          Todas ({notificacoes.length})
        </button>
        <button
          className={`filtro-btn ${filtro === "nao-lidas" ? "ativo" : ""}`}
          onClick={() => setFiltro("nao-lidas")}
        >
          Não lidas ({naoLidas})
        </button>
        <button
          className={`filtro-btn ${filtro === "lidas" ? "ativo" : ""}`}
          onClick={() => setFiltro("lidas")}
        >
          Lidas ({notificacoes.length - naoLidas})
        </button>
      </div>

      {/* LISTA DE NOTIFICAÇÕES */}
      <div className="notificacoes-lista-page">
        {notificacoes.length > 0 ? (
          notificacoes.map(notificacao => (
            <div
              key={notificacao.id}
              className={`notificacao-item-page ${notificacao.lida ? "lida" : ""}`}
              onClick={() => handleClicarNotificacao(notificacao)}
            >
              <div className="notificacao-icone-page">
                {getIcone(notificacao.tipo)}
              </div>
              <div className="notificacao-conteudo-page">
                <p className="notificacao-mensagem-page">
                  {notificacao.mensagem}
                </p>
                <span className="notificacao-data-page">
                  {formatarData(notificacao.data)}
                </span>
              </div>
              <div className="notificacao-acoes-page">
                {!notificacao.lida && (
                  <button
                    className="btn-marcar-lida-page"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMarcarComoLida(notificacao.id);
                    }}
                    title="Marcar como lida"
                  >
                    ✓ Marcar como lida
                  </button>
                )}
                <button
                  className="btn-remover-page"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemover(notificacao.id);
                  }}
                  title="Remover"
                >
                  × Remover
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="notificacoes-vazio-page">
            <p>Nenhuma notificação {filtro === "nao-lidas" ? "não lida" : filtro === "lidas" ? "lida" : ""}</p>
          </div>
        )}
      </div>
    </div>
  );
}

