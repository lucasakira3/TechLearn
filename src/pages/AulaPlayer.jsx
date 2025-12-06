// src/pages/AulaPlayer.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom"; 
import { cursosDB } from "../assets/cursos";
import { getQuiz } from "../assets/quizzes";
import SidebarAulas from "../components/SidebarAulas";
import Quiz from "../components/Quiz";
import { salvarUltimaAula } from "../utils/userProgress";
import { getSessionUser } from "../utils/auth"; 
import "../css/player.css";
import "../css/quiz.css";

export default function AulaPlayer() {
  const { id, aulaId } = useParams();
  const navigate = useNavigate(); 
  
  // Estado do Usuário
  const [usuario, setUsuario] = useState(null);

  const [comentarios, setComentarios] = useState([]);
  const [novoComentario, setNovoComentario] = useState("");
  const [materiais, setMateriais] = useState([]);

  const curso = cursosDB[id];
  const aula = curso?.aulas.find(a => a.id.toString() === aulaId);

  useEffect(() => {
    const user = getSessionUser();
    if (user) {
      setUsuario(user);
    }

  }, []);

  useEffect(() => {
    if (curso && aula) {
      salvarUltimaAula(id, aulaId, aula.title);
    }
  }, [id, aulaId, curso, aula]);

  useEffect(() => {
    const key = `comentarios_${id}_${aulaId}`;
    const salvos = localStorage.getItem(key);
    if (salvos) {
      setComentarios(JSON.parse(salvos));
    }

    const materiaisKey = `materiais_${id}_${aulaId}`;
    const materiaisSalvos = localStorage.getItem(materiaisKey);
    if (materiaisSalvos) {
      setMateriais(JSON.parse(materiaisSalvos));
    } else {
      // Materiais padrão de exemplo
      setMateriais([
        { id: 1, nome: "Slides da Aula", tipo: "PDF", tamanho: "2.5 MB" },
        { id: 2, nome: "Código Fonte", tipo: "ZIP", tamanho: "1.2 MB" },
        { id: 3, nome: "Material Complementar", tipo: "PDF", tamanho: "3.1 MB" }
      ]);
    }
  }, [id, aulaId]);

  const handleAdicionarComentario = (e) => {
    e.preventDefault();
    if (!novoComentario.trim()) return;

    // 2. Validação de Login para comentar
    if (!usuario) {
      const confirmar = window.confirm("Você precisa estar logado para comentar. Deseja fazer login agora?");
      if (confirmar) {
        navigate('/login');
      }
      return;
    }

    const comentario = {
      id: Date.now(),
      texto: novoComentario,
      autor: usuario.nome, 
      data: new Date().toISOString(),
      curtidas: 0
    };

    const novosComentarios = [comentario, ...comentarios];
    setComentarios(novosComentarios);
    setNovoComentario("");

    const key = `comentarios_${id}_${aulaId}`;
    localStorage.setItem(key, JSON.stringify(novosComentarios));
  };

  const handleCurtir = (comentarioId) => {
    const atualizados = comentarios.map(c =>
      c.id === comentarioId ? { ...c, curtidas: c.curtidas + 1 } : c
    );
    setComentarios(atualizados);
    const key = `comentarios_${id}_${aulaId}`;
    localStorage.setItem(key, JSON.stringify(atualizados));
  };

  const handleDownload = (material) => {
    let conteudo = "";
    let tipoMime = "";

    if (material.tipo === "PDF") {
      tipoMime = "application/pdf";
      conteudo = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
>>
>>
>>
endobj
4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
100 700 Td
(${material.nome}) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000306 00000 n
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
400
%%EOF`;
    } else if (material.tipo === "ZIP") {
      tipoMime = "application/zip";
      conteudo = `PK\x03\x04\n\x00\x00\x00\x00\x00${material.nome.replace(/\s/g, "_")}.txt\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00${material.nome} - Material da aula`;
    } else {
      tipoMime = "application/octet-stream";
      conteudo = `Material: ${material.nome}\nTipo: ${material.tipo}\nTamanho: ${material.tamanho}\n\nEste é um arquivo de exemplo do material da aula.`;
    }

    const blob = new Blob([conteudo], { type: tipoMime });
    
    const url = window.URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = `${material.nome.replace(/\s/g, "_")}.${material.tipo.toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    
    // Limpar
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const formatarData = (dataISO) => {
    const data = new Date(dataISO);
    return data.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (!curso || !aula) {
    return <h2 style={{ padding: 40 }}>Aula não encontrada</h2>;
  }

  return (
    <div className="aula-player-layout">

      {/* SIDEBAR */}
      <SidebarAulas curso={curso} aulaAtual={aulaId} />

      {/* CONTEÚDO PRINCIPAL */}
      <div className="aula-player-content">

        <Link to={`/curso/${id}`} className="btn btn-ghost back-btn">
          ← Voltar ao curso
        </Link>

        <h1>{aula.title}</h1>
        <p className="muted">{curso.title}</p>

        {/* PLAYER */}
        <div className="panel video-wrapper">
          <iframe
            width="100%"
            height="520"
            src={`https://www.youtube.com/embed/${aula.videoId}`}
            allowFullScreen
            title={aula.title}
          />
        </div>

        {/* MATERIAIS PARA DOWNLOAD */}
        <div className="panel materiais-panel">
          <h2>📥 Materiais para Download</h2>
          {materiais.length > 0 ? (
            <div className="materiais-lista">
              {materiais.map(material => (
                <div key={material.id} className="material-item">
                  <div className="material-info">
                    <span className="material-icon">
                      {material.tipo === "PDF" ? "📄" : material.tipo === "ZIP" ? "📦" : "📎"}
                    </span>
                    <div>
                      <p className="material-nome">{material.nome}</p>
                      <span className="material-meta">{material.tipo} • {material.tamanho}</span>
                    </div>
                  </div>
                  <button
                    className="btn btn-primary btn-download"
                    onClick={() => handleDownload(material)}
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">Nenhum material disponível para esta aula.</p>
          )}
        </div>

        {/* COMENTÁRIOS DA AULA */}
        <div className="panel comentarios-panel">
          <h2>💬 Comentários da Aula</h2>

          {/* Formulário de novo comentário */}
          <form onSubmit={handleAdicionarComentario} className="comentario-form">
            <textarea
              className="comentario-input"
              placeholder={usuario ? `Comente como ${usuario.nome}...` : "Faça login para compartilhar suas dúvidas..."}
              value={novoComentario}
              onChange={(e) => setNovoComentario(e.target.value)}
              rows="3"
            />
            <button 
              type="submit" 
              className={`btn ${usuario ? 'btn-primary' : 'btn-secondary'}`}
              title={!usuario ? "Necessário fazer login" : ""}
            >
              {usuario ? "Publicar Comentário" : "Fazer Login para Comentar"}
            </button>
          </form>

          {/* Lista de comentários */}
          <div className="comentarios-lista">
            {comentarios.length > 0 ? (
              comentarios.map(comentario => (
                <div key={comentario.id} className="comentario-item">
                  <div className="comentario-header">
                    <div className="comentario-autor">
                      {/* Avatar baseado na inicial do nome */}
                      <span className="avatar">
                        {comentario.autor ? comentario.autor[0].toUpperCase() : "?"}
                      </span>
                      <div>
                        <p className="autor-nome">{comentario.autor}</p>
                        <span className="comentario-data">{formatarData(comentario.data)}</span>
                      </div>
                    </div>
                  </div>
                  <p className="comentario-texto">{comentario.texto}</p>
                  <div className="comentario-acoes">
                    <button
                      className="btn-like"
                      onClick={() => handleCurtir(comentario.id)}
                    >
                      👍 Curtir {comentario.curtidas > 0 && `(${comentario.curtidas})`}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="muted comentarios-vazio">
                Seja o primeiro a comentar! Compartilhe suas dúvidas ou insights sobre esta aula.
              </p>
            )}
          </div>
        </div>

        {/* QUIZ/EXERCÍCIOS */}
        <Quiz
          quiz={getQuiz(id, parseInt(aulaId))}
          cursoId={id}
          aulaId={aulaId}
          onQuizComplete={(resultado) => {
            console.log("Quiz completo:", resultado);
          }}
        />
      </div>
    </div>
  );
}