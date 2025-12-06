// src/pages/TopicoDetalhes.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { topicosDB } from "../assets/forum";
import { getSessionUser } from "../utils/auth";
import { getEmailFromAutor } from "../utils/initUsers";
import { notificarRespostaPost } from "../utils/notificacoes";
import { processarMencoes } from "../utils/mencionar";
import "../css/topico-detalhes.css";

export default function TopicoDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [topico, setTopico] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [novoComentario, setNovoComentario] = useState("");
  const [respostaPara, setRespostaPara] = useState(null);
  const [textoResposta, setTextoResposta] = useState("");
  const [ordenacao, setOrdenacao] = useState("recente");
  const [curtido, setCurtido] = useState(false);

  // Função para gerar comentários iniciais baseados no número de comentários do tópico
  const gerarComentariosIniciais = (quantidade, topico) => {
    const comentarios = [];
    const autores = [
      { nome: "Ana Silva", avatar: "A" },
      { nome: "Carlos Mendes", avatar: "C" },
      { nome: "Maria Santos", avatar: "M" },
      { nome: "João Oliveira", avatar: "J" },
      { nome: "Pedro Costa", avatar: "P" },
      { nome: "Lucas Ferreira", avatar: "L" },
      { nome: "Fernanda Lima", avatar: "F" },
      { nome: "Rafael Alves", avatar: "R" }
    ];

    const textosExemplo = [
      "Ótima pergunta! Isso é muito importante para entender React.",
      "Concordo totalmente. Recomendo também estudar sobre hooks customizados.",
      "Já tive esse mesmo problema. A solução é...",
      "Excelente projeto! Parabéns pelo trabalho.",
      "Muito útil, obrigado por compartilhar!",
      "Isso me ajudou muito, valeu mesmo!",
      "Tenho uma dúvida relacionada...",
      "Ótima explicação, ficou muito claro agora."
    ];

    for (let i = 0; i < quantidade && i < textosExemplo.length; i++) {
      const autor = autores[i % autores.length];
      const data = new Date(Date.now() - (i * 2 * 60 * 60 * 1000)); // Comentários espaçados em 2 horas
      
      comentarios.push({
        id: Date.now() + i,
        texto: textosExemplo[i],
        autor: autor,
        data: data.toISOString(),
        curtidas: Math.floor(Math.random() * 10),
        respostas: []
      });
    }

    return comentarios;
  };

  useEffect(() => {
    // Carregar tópico
    const topicosSalvos = JSON.parse(localStorage.getItem('topicos_forum') || '[]');
    const topicoEncontrado = [...topicosDB, ...topicosSalvos].find(t => t.id === id);
    
    if (!topicoEncontrado) {
      navigate('/forum');
      return;
    }

    setTopico(topicoEncontrado);

    // Carregar ou inicializar comentários
    const key = `comentarios_topico_${id}`;
    const comentariosSalvos = localStorage.getItem(key);
    
    if (comentariosSalvos) {
      setComentarios(JSON.parse(comentariosSalvos));
    } else {
      // Se não há comentários salvos mas o tópico tem comentários, criar comentários iniciais
      if (topicoEncontrado.comentarios > 0) {
        const comentariosIniciais = gerarComentariosIniciais(topicoEncontrado.comentarios, topicoEncontrado);
        setComentarios(comentariosIniciais);
        localStorage.setItem(key, JSON.stringify(comentariosIniciais));
      }
    }

    // Verificar se já curtiu
    const curtidoKey = `curtido_topico_${id}`;
    setCurtido(localStorage.getItem(curtidoKey) === 'true');
  }, [id, navigate]);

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

  const handleCurtir = () => {
    if (!topico) return;

    // Verificar login
    const usuario = getSessionUser();
    if (!usuario) {
      alert('Por favor, faça login para curtir.');
      navigate('/login');
      return;
    }

    const key = `curtido_topico_${id}`;
    const novoEstado = !curtido;
    setCurtido(novoEstado);
    localStorage.setItem(key, novoEstado.toString());

    // Atualizar contador (em produção, faria requisição à API)
    const novoTopico = {
      ...topico,
      curtidas: novoEstado ? topico.curtidas + 1 : topico.curtidas - 1
    };
    setTopico(novoTopico);
  };

  const handleAdicionarComentario = (e) => {
    e.preventDefault();
    
    // Verificar login
    const usuario = getSessionUser();
    if (!usuario) {
      alert('Por favor, faça login para comentar.');
      navigate('/login');
      return;
    }

    if (!novoComentario.trim()) return;

    // Processar menções no comentário
    processarMencoes(
      novoComentario,
      usuario.email,
      usuario.nome,
      topico.id,
      topico.titulo
    );

    const comentario = {
      id: Date.now(),
      texto: novoComentario,
      autor: {
        nome: usuario.nome,
        avatar: usuario.nome[0].toUpperCase(),
        id: usuario.email
      },
      data: new Date().toISOString(),
      curtidas: 0,
      respostas: [],
      respostaPara: null
    };

    const novosComentarios = [comentario, ...comentarios];
    setComentarios(novosComentarios);
    setNovoComentario("");

    // Salvar
    const key = `comentarios_topico_${id}`;
    localStorage.setItem(key, JSON.stringify(novosComentarios));

    // Notificar o autor do tópico (se não for o próprio autor)
    if (topico && topico.autor && usuario) {
      const emailAutorPost = getEmailFromAutor(topico.autor);
      if (emailAutorPost && emailAutorPost.toLowerCase() !== usuario.email.toLowerCase()) {
        notificarRespostaPost(
          emailAutorPost,
          usuario.email,
          usuario.nome,
          topico.id,
          topico.titulo
        );
      }
    }

    // Atualizar contador de comentários do tópico
    const novoTopico = {
      ...topico,
      comentarios: topico.comentarios + 1
    };
    setTopico(novoTopico);
  };

  const handleResponder = (comentarioId) => {
    setRespostaPara(comentarioId);
    setTextoResposta("");
  };

  const handleEnviarResposta = (e, comentarioPaiId) => {
    e.preventDefault();

    // Verificar login
    const usuario = getSessionUser();
    if (!usuario) {
      alert('Por favor, faça login para responder.');
      navigate('/login');
      return;
    }

    if (!textoResposta.trim()) return;

    // Processar menções na resposta
    processarMencoes(
      textoResposta,
      usuario.email,
      usuario.nome,
      topico.id,
      topico.titulo
    );

    const resposta = {
      id: Date.now(),
      texto: textoResposta,
      autor: {
        nome: usuario.nome,
        avatar: usuario.nome[0].toUpperCase(),
        id: usuario.email
      },
      data: new Date().toISOString(),
      curtidas: 0,
      respostaPara: comentarioPaiId
    };

    const novosComentarios = comentarios.map(com => {
      if (com.id === comentarioPaiId) {
        return {
          ...com,
          respostas: [...(com.respostas || []), resposta]
        };
      }
      return com;
    });

    setComentarios(novosComentarios);
    setTextoResposta("");
    setRespostaPara(null);

    // Salvar
    const key = `comentarios_topico_${id}`;
    localStorage.setItem(key, JSON.stringify(novosComentarios));

    // Notificar o autor do comentário respondido (se não for o próprio autor)
    const comentarioPai = comentarios.find(c => c.id === comentarioPaiId);
    if (comentarioPai && comentarioPai.autor && usuario) {
      const emailAutorComentario = getEmailFromAutor(comentarioPai.autor);
      if (emailAutorComentario && emailAutorComentario.toLowerCase() !== usuario.email.toLowerCase()) {
        notificarRespostaPost(
          emailAutorComentario,
          usuario.email,
          usuario.nome,
          topico.id,
          topico.titulo
        );
      }
    }
  };

  const handleCurtirComentario = (comentarioId, isResposta = false, comentarioPaiId = null) => {
    const novosComentarios = comentarios.map(com => {
      if (isResposta && com.id === comentarioPaiId) {
        return {
          ...com,
          respostas: com.respostas.map(resp => 
            resp.id === comentarioId 
              ? { ...resp, curtidas: resp.curtidas + 1 }
              : resp
          )
        };
      } else if (!isResposta && com.id === comentarioId) {
        return {
          ...com,
          curtidas: com.curtidas + 1
        };
      }
      return com;
    });

    setComentarios(novosComentarios);
    const key = `comentarios_topico_${id}`;
    localStorage.setItem(key, JSON.stringify(novosComentarios));
  };

  const comentariosOrdenados = [...comentarios].sort((a, b) => {
    if (ordenacao === "recente") {
      return new Date(b.data) - new Date(a.data);
    } else if (ordenacao === "votado") {
      return b.curtidas - a.curtidas;
    }
    return 0;
  });

  if (!topico) {
    return null;
  }

  return (
    <div className="container topico-detalhes-page">
      <Link to="/forum" className="btn btn-ghost back-link">
        ← Voltar ao Fórum
      </Link>

      {/* TÓPICO PRINCIPAL */}
      <article className="topico-principal">
        <div className="topico-header">
          <div
            className="topico-autor"
            onClick={() => {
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
          <span className={`categoria-badge categoria-${topico.categoria.toLowerCase()}`}>
            {topico.categoria}
          </span>
        </div>

        <h1 className="topico-titulo">{topico.titulo}</h1>

        {topico.imagem && (
          <div className="topico-imagem">
            <img src={topico.imagem} alt={topico.titulo} />
          </div>
        )}

        <div className="topico-conteudo">
          {topico.conteudo.split('\n').map((paragrafo, index) => (
            <p key={index}>{paragrafo}</p>
          ))}
        </div>

        <div className="topico-tags">
          {topico.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <div className="topico-acoes">
          <button
            className={`btn-curtir ${curtido ? 'curtido' : ''}`}
            onClick={handleCurtir}
          >
            👍 {topico.curtidas}
          </button>
          <div className="topico-stats">
            <span>💬 {topico.comentarios} comentários</span>
            <span>👁️ {topico.visualizacoes} visualizações</span>
          </div>
        </div>
      </article>

      {/* COMENTÁRIOS */}
      <section className="comentarios-section">
        <div className="comentarios-header">
          <h2>💬 Comentários ({comentarios.length})</h2>
          <div className="ordenacao-comentarios">
            <label htmlFor="ordenacao-comentarios">Ordenar:</label>
            <select
              id="ordenacao-comentarios"
              value={ordenacao}
              onChange={(e) => setOrdenacao(e.target.value)}
              className="select-ordenacao"
            >
              <option value="recente">Mais recente</option>
              <option value="votado">Mais votado</option>
            </select>
          </div>
        </div>

        {/* Formulário de novo comentário */}
        <form onSubmit={handleAdicionarComentario} className="comentario-form">
          <textarea
            className="comentario-input"
            placeholder="Escreva um comentário..."
            value={novoComentario}
            onChange={(e) => setNovoComentario(e.target.value)}
            rows="3"
          />
          <button type="submit" className="btn btn-primary">
            Comentar
          </button>
        </form>

        {/* Lista de comentários */}
        <div className="comentarios-lista">
          {comentariosOrdenados.length > 0 ? (
            comentariosOrdenados.map(comentario => (
              <div key={comentario.id} className="comentario-item">
                <div className="comentario-header">
                  <div
                    className="comentario-autor"
                    onClick={() => {
                      const emailAutor = getEmailFromAutor(comentario.autor);
                      if (emailAutor) {
                        navigate(`/forum/perfil/${emailAutor}`);
                      }
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="avatar pequeno">{comentario.autor.avatar}</div>
                    <div>
                      <p className="autor-nome">{comentario.autor.nome}</p>
                      <span className="comentario-data">{formatarData(comentario.data)}</span>
                    </div>
                  </div>
                </div>
                <p className="comentario-texto">{comentario.texto}</p>
                <div className="comentario-acoes">
                  <button
                    className="btn-like"
                    onClick={() => handleCurtirComentario(comentario.id)}
                  >
                    👍 {comentario.curtidas > 0 && comentario.curtidas}
                  </button>
                  <button
                    className="btn-responder"
                    onClick={() => handleResponder(comentario.id)}
                  >
                    💬 Responder
                  </button>
                </div>

                {/* Formulário de resposta */}
                {respostaPara === comentario.id && (
                  <form
                    onSubmit={(e) => handleEnviarResposta(e, comentario.id)}
                    className="resposta-form"
                  >
                    <textarea
                      className="resposta-input"
                      placeholder="Escreva uma resposta..."
                      value={textoResposta}
                      onChange={(e) => setTextoResposta(e.target.value)}
                      rows="2"
                    />
                    <div className="resposta-acoes">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => {
                          setRespostaPara(null);
                          setTextoResposta("");
                        }}
                      >
                        Cancelar
                      </button>
                      <button type="submit" className="btn btn-primary">
                        Responder
                      </button>
                    </div>
                  </form>
                )}

                {/* Réplicas (respostas) */}
                {comentario.respostas && comentario.respostas.length > 0 && (
                  <div className="respostas-lista">
                    {comentario.respostas.map(resposta => (
                      <div key={resposta.id} className="resposta-item">
                        <div className="resposta-header">
                          <div
                            className="resposta-autor"
                            onClick={() => {
                              const emailAutor = getEmailFromAutor(resposta.autor);
                              if (emailAutor) {
                                navigate(`/forum/perfil/${emailAutor}`);
                              }
                            }}
                            style={{ cursor: 'pointer' }}
                          >
                            <div className="avatar pequeno">{resposta.autor.avatar}</div>
                            <div>
                              <p className="autor-nome">{resposta.autor.nome}</p>
                              <span className="resposta-data">{formatarData(resposta.data)}</span>
                            </div>
                          </div>
                        </div>
                        <p className="resposta-texto">{resposta.texto}</p>
                        <button
                          className="btn-like pequeno"
                          onClick={() => handleCurtirComentario(resposta.id, true, comentario.id)}
                        >
                          👍 {resposta.curtidas > 0 && resposta.curtidas}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="comentarios-vazio">
              Seja o primeiro a comentar!
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

