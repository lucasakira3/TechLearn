// src/pages/PerfilComunidade.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { topicosDB, getTopicos } from "../assets/forum";
import { readUsers } from "../utils/auth";
import { getIdToEmail } from "../utils/initUsers";
import "../css/perfil-comunidade.css";

export default function PerfilComunidade() {
  const { email } = useParams();
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [posts, setPosts] = useState([]);
  const [comentarios, setComentarios] = useState([]);
  const [badges, setBadges] = useState([]);
  const [abaAtiva, setAbaAtiva] = useState("posts");

  useEffect(() => {
    // Carregar dados do usuário
    const users = readUsers();
    const idToEmail = getIdToEmail();
    
    // Tentar encontrar por email direto ou por ID mapeado
    let userKey = email?.toLowerCase();
    if (!users[userKey] && idToEmail[email]) {
      userKey = idToEmail[email].toLowerCase();
    }
    
    const usuarioEncontrado = users[userKey];

    if (!usuarioEncontrado) {
      navigate('/forum');
      return;
    }

    setUsuario(usuarioEncontrado);

    // Carregar posts do usuário
    const topicosSalvos = JSON.parse(localStorage.getItem('topicos_forum') || '[]');
    const todosTopicos = [...topicosDB, ...topicosSalvos];
    const postsUsuario = todosTopicos.filter(t => {
      const emailAutor = t.autor.email?.toLowerCase() || (t.autor.id && idToEmail[t.autor.id]?.toLowerCase());
      return emailAutor === userKey || t.autor.id === email || t.autor.email === email;
    });
    setPosts(postsUsuario);

    // Carregar comentários do usuário
    const todosComentarios = [];
    todosTopicos.forEach(topico => {
      const key = `comentarios_topico_${topico.id}`;
      const comentariosSalvos = localStorage.getItem(key);
      if (comentariosSalvos) {
        const comentariosTopico = JSON.parse(comentariosSalvos);
        comentariosTopico.forEach(com => {
          const emailComentario = com.autor.email?.toLowerCase() || (com.autor.id && idToEmail[com.autor.id]?.toLowerCase());
          if (emailComentario === userKey || com.autor.id === email || com.autor.email === email) {
            todosComentarios.push({
              ...com,
              topicoId: topico.id,
              topicoTitulo: topico.titulo
            });
          }
          // Verificar respostas também
          if (com.respostas) {
            com.respostas.forEach(resp => {
              if (resp.autor.id === userKey || resp.autor.email === userKey) {
                todosComentarios.push({
                  ...resp,
                  topicoId: topico.id,
                  topicoTitulo: topico.titulo,
                  isResposta: true
                });
              }
            });
          }
        });
      }
    });
    setComentarios(todosComentarios);

    // Calcular badges baseado em atividades
    calcularBadges(postsUsuario, todosComentarios, usuarioEncontrado);
  }, [email, navigate]);

  const calcularBadges = (postsUsuario, comentariosUsuario, usuario) => {
    const badgesCalculados = [];

    // Badge de posts
    if (postsUsuario.length >= 10) {
      badgesCalculados.push({ nome: "📝 Autor Prolífico", cor: "#43d9ad", descricao: "Publicou 10+ tópicos" });
    } else if (postsUsuario.length >= 5) {
      badgesCalculados.push({ nome: "✍️ Autor Ativo", cor: "#e95dff", descricao: "Publicou 5+ tópicos" });
    }

    // Badge de comentários
    if (comentariosUsuario.length >= 50) {
      badgesCalculados.push({ nome: "💬 Comentarista Expert", cor: "#ffc107", descricao: "50+ comentários" });
    } else if (comentariosUsuario.length >= 20) {
      badgesCalculados.push({ nome: "💭 Comentarista Ativo", cor: "#2196f3", descricao: "20+ comentários" });
    }

    // Badge de XP
    if (usuario.xpTotal >= 1000) {
      badgesCalculados.push({ nome: "🏆 Mestre", cor: "#ff6b6b", descricao: "1000+ XP" });
    } else if (usuario.xpTotal >= 500) {
      badgesCalculados.push({ nome: "⭐ Experiente", cor: "#4caf50", descricao: "500+ XP" });
    }

    // Badge de cursos
    if (usuario.cursosConcluidos?.length >= 10) {
      badgesCalculados.push({ nome: "🎓 Estudante Dedicado", cor: "#9c27b0", descricao: "10+ cursos concluídos" });
    } else if (usuario.cursosConcluidos?.length >= 5) {
      badgesCalculados.push({ nome: "📚 Estudante Consistente", cor: "#facc15", descricao: "5+ cursos concluídos" });
    }

    setBadges(badgesCalculados);
  };

  const formatarData = (dataISO) => {
    const data = new Date(dataISO);
    return data.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  if (!usuario) {
    return null;
  }

  const totalCurtidas = posts.reduce((acc, post) => acc + (post.curtidas || 0), 0);
  const totalComentarios = comentarios.length;

  return (
    <div className="container perfil-comunidade-page">
      <Link to="/forum" className="btn btn-ghost back-link">
        ← Voltar ao Fórum
      </Link>

      {/* HEADER DO PERFIL */}
      <div className="perfil-comunidade-header">
        <div className="perfil-avatar-grande">
          {usuario.avatar ? (
            <img src={usuario.avatar} alt={usuario.nome} />
          ) : (
            <div className="avatar-placeholder">
              {usuario.nome[0].toUpperCase()}
            </div>
          )}
        </div>

        <div className="perfil-info-principal">
          <h1>{usuario.nome}</h1>
          <p className="perfil-email">{usuario.email}</p>
          
          {usuario.bio && (
            <p className="perfil-bio-texto">{usuario.bio}</p>
          )}

          {/* Redes Sociais */}
          <div className="redes-sociais">
            {usuario.github && (
              <a href={usuario.github} target="_blank" rel="noopener noreferrer" className="rede-social-link">
                <span>🔗</span> GitHub
              </a>
            )}
            {usuario.linkedin && (
              <a href={usuario.linkedin} target="_blank" rel="noopener noreferrer" className="rede-social-link">
                <span>🔗</span> LinkedIn
              </a>
            )}
            {usuario.portfolio && (
              <a href={usuario.portfolio} target="_blank" rel="noopener noreferrer" className="rede-social-link">
                <span>🔗</span> Portfólio
              </a>
            )}
          </div>
        </div>

        <div className="perfil-stats-rapidas">
          <div className="stat-rapida">
            <span className="stat-numero">{posts.length}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-rapida">
            <span className="stat-numero">{totalComentarios}</span>
            <span className="stat-label">Comentários</span>
          </div>
          <div className="stat-rapida">
            <span className="stat-numero">{totalCurtidas}</span>
            <span className="stat-label">Curtidas</span>
          </div>
          <div className="stat-rapida">
            <span className="stat-numero">{usuario.xpTotal || 0}</span>
            <span className="stat-label">XP</span>
          </div>
        </div>
      </div>

      {/* BADGES */}
      {badges.length > 0 && (
        <div className="perfil-badges-section">
          <h2>🏆 Badges e Conquistas</h2>
          <div className="badges-grid">
            {badges.map((badge, index) => (
              <div key={index} className="badge-item" style={{ borderColor: badge.cor }}>
                <span className="badge-nome">{badge.nome}</span>
                <span className="badge-descricao">{badge.descricao}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABAS */}
      <div className="perfil-abas">
        <button
          className={`aba-btn ${abaAtiva === "posts" ? "ativa" : ""}`}
          onClick={() => setAbaAtiva("posts")}
        >
          📝 Posts ({posts.length})
        </button>
        <button
          className={`aba-btn ${abaAtiva === "comentarios" ? "ativa" : ""}`}
          onClick={() => setAbaAtiva("comentarios")}
        >
          💬 Comentários ({comentarios.length})
        </button>
      </div>

      {/* CONTEÚDO DAS ABAS */}
      <div className="perfil-conteudo">
        {abaAtiva === "posts" && (
          <div className="posts-lista">
            {posts.length > 0 ? (
              posts.map(post => (
                <Link
                  key={post.id}
                  to={`/forum/topico/${post.id}`}
                  className="post-card"
                >
                  <div className="post-header">
                    <span className={`categoria-badge categoria-${post.categoria.toLowerCase()}`}>
                      {post.categoria}
                    </span>
                    <span className="post-data">{formatarData(post.data)}</span>
                  </div>
                  <h3 className="post-titulo">{post.titulo}</h3>
                  <p className="post-preview">
                    {post.conteudo.length > 150
                      ? `${post.conteudo.substring(0, 150)}...`
                      : post.conteudo}
                  </p>
                  <div className="post-stats">
                    <span>👍 {post.curtidas || 0}</span>
                    <span>💬 {post.comentarios || 0}</span>
                    <span>👁️ {post.visualizacoes || 0}</span>
                  </div>
                </Link>
              ))
            ) : (
              <p className="vazio">Nenhum post ainda.</p>
            )}
          </div>
        )}

        {abaAtiva === "comentarios" && (
          <div className="comentarios-lista">
            {comentarios.length > 0 ? (
              comentarios.map((comentario, index) => (
                <Link
                  key={index}
                  to={`/forum/topico/${comentario.topicoId}`}
                  className="comentario-card"
                >
                  <div className="comentario-header">
                    <span className="comentario-tipo">
                      {comentario.isResposta ? "↳ Resposta em" : "💬 Comentário em"}
                    </span>
                    <span className="comentario-data">{formatarData(comentario.data)}</span>
                  </div>
                  <h4 className="comentario-topico">{comentario.topicoTitulo}</h4>
                  <p className="comentario-texto">
                    {comentario.texto.length > 200
                      ? `${comentario.texto.substring(0, 200)}...`
                      : comentario.texto}
                  </p>
                  <div className="comentario-stats">
                    <span>👍 {comentario.curtidas || 0}</span>
                  </div>
                </Link>
              ))
            ) : (
              <p className="vazio">Nenhum comentário ainda.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

