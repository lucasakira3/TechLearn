// src/components/Notificacoes.jsx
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
import "../css/notificacoes.css";

export default function Notificacoes() {
  const navigate = useNavigate();
  const [notificacoes, setNotificacoes] = useState([]);
  const [mostrarDropdown, setMostrarDropdown] = useState(false);
  const [naoLidas, setNaoLidas] = useState(0);
  const [usuario, setUsuario] = useState(null);

  // Carregar usuário apenas uma vez
  useEffect(() => {
    setUsuario(getSessionUser());
  }, []);

  const carregarNotificacoes = useCallback(() => {
    if (!usuario || !usuario.email) return;
    
    const todas = obterNotificacoes(usuario.email);
    const naoLidasCount = contarNotificacoesNaoLidas(usuario.email);
    
    // Ordenar por data (mais recentes primeiro)
    const ordenadas = todas.sort((a, b) => new Date(b.data) - new Date(a.data));
    
    setNotificacoes(ordenadas.slice(0, 10)); // Mostrar apenas as 10 mais recentes
    setNaoLidas(naoLidasCount);
  }, [usuario]);

  useEffect(() => {
    if (usuario) {
      carregarNotificacoes();
      
      // Atualizar a cada 30 segundos (reduzido para melhor performance)
      const interval = setInterval(carregarNotificacoes, 30000);
      return () => clearInterval(interval);
    }
  }, [usuario, carregarNotificacoes]);

  // Recarregar quando o dropdown for aberto
  useEffect(() => {
    if (mostrarDropdown && usuario) {
      carregarNotificacoes();
    }
  }, [mostrarDropdown, carregarNotificacoes, usuario]);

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
    if (!usuario || !usuario.email) return;
    if (!notificacao.lida) {
      handleMarcarComoLida(notificacao.id);
    }
    setMostrarDropdown(false);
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
        month: "2-digit"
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
    <div className="notificacoes-container">
      <button
        className="notificacoes-btn"
        onClick={() => setMostrarDropdown(!mostrarDropdown)}
      >
        <span className="notificacoes-icon"><i className="fas fa-bell"></i></span>
        {naoLidas > 0 && (
          <span className="notificacoes-badge">{naoLidas}</span>
        )}
      </button>

      {mostrarDropdown && (
        <>
          <div
            className="notificacoes-overlay"
            onClick={() => setMostrarDropdown(false)}
          />
          <div className="notificacoes-dropdown">
            <div className="notificacoes-header">
              <h3>Notificações</h3>
              {notificacoes.length > 0 && (
                <button
                  className="btn-marcar-todas"
                  onClick={handleMarcarTodasComoLidas}
                >
                  Marcar todas como lidas
                </button>
              )}
            </div>

            <div className="notificacoes-lista">
              {notificacoes.length > 0 ? (
                notificacoes.map(notificacao => (
                  <div
                    key={notificacao.id}
                    className={`notificacao-item ${notificacao.lida ? "lida" : ""}`}
                    onClick={() => handleClicarNotificacao(notificacao)}
                  >
                    <div className="notificacao-icone">
                      {getIcone(notificacao.tipo)}
                    </div>
                    <div className="notificacao-conteudo">
                      <p className="notificacao-mensagem">
                        {notificacao.mensagem}
                      </p>
                      <span className="notificacao-data">
                        {formatarData(notificacao.data)}
                      </span>
                    </div>
                    <div className="notificacao-acoes">
                      {!notificacao.lida && (
                        <button
                          className="btn-marcar-lida"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarcarComoLida(notificacao.id);
                          }}
                          title="Marcar como lida"
                        >
                          ✓
                        </button>
                      )}
                      <button
                        className="btn-remover"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemover(notificacao.id);
                        }}
                        title="Remover"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="notificacoes-vazio">
                  <p>Nenhuma notificação</p>
                </div>
              )}
            </div>

            {notificacoes.length > 0 && (
              <div className="notificacoes-footer">
                <Link to="/forum/notificacoes" onClick={() => setMostrarDropdown(false)}>
                  Ver todas as notificações
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

