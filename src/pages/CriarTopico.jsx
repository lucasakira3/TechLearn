// src/pages/CriarTopico.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { categorias } from "../assets/forum";
import { getSessionUser } from "../utils/auth";
import "../css/criar-topico.css";

export default function CriarTopico() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [titulo, setTitulo] = useState("");

  // Verificar login ao carregar
  useEffect(() => {
    const user = getSessionUser();
    if (!user) {
      alert('Por favor, faça login para criar um tópico.');
      navigate('/login');
      return;
    }
    setUsuario(user);
  }, [navigate]);
  const [conteudo, setConteudo] = useState("");
  const [categoria, setCategoria] = useState("Dúvidas");
  const [tags, setTags] = useState([]);
  const [novaTag, setNovaTag] = useState("");
  const [imagem, setImagem] = useState(null);
  const [imagemPreview, setImagemPreview] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const handleAdicionarTag = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Previne que o evento se propague para o formulário pai
    if (novaTag.trim() && !tags.includes(novaTag.trim())) {
      setTags([...tags, novaTag.trim()]);
      setNovaTag("");
    }
  };

  const handleRemoverTag = (tagParaRemover) => {
    setTags(tags.filter(tag => tag !== tagParaRemover));
  };

  const handleImagemChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validar tipo de arquivo
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione apenas arquivos de imagem.');
        return;
      }

      // Validar tamanho (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('A imagem deve ter no máximo 5MB.');
        return;
      }

      setImagem(file);
      
      // Criar preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagemPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoverImagem = () => {
    setImagem(null);
    setImagemPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!titulo.trim() || !conteudo.trim()) {
      alert('Por favor, preencha título e conteúdo.');
      return;
    }

    setEnviando(true);

    // Simular upload (em produção, faria requisição real)
    setTimeout(() => {
      // Criar novo tópico
      const novoTopico = {
        id: `t${Date.now()}`,
        titulo: titulo.trim(),
        conteudo: conteudo.trim(),
        autor: {
          nome: usuario.nome,
          avatar: usuario.nome[0].toUpperCase(),
          id: usuario.email
        },
        categoria: categoria,
        tags: tags,
        imagem: imagemPreview,
        curtidas: 0,
        comentarios: 0,
        data: new Date().toISOString(),
        visualizacoes: 0,
        fixado: false
      };

      // Salvar no localStorage (em produção, salvaria na API)
      const topicosExistentes = JSON.parse(localStorage.getItem('topicos_forum') || '[]');
      topicosExistentes.unshift(novoTopico);
      localStorage.setItem('topicos_forum', JSON.stringify(topicosExistentes));

      setEnviando(false);
      
      // Redirecionar para o fórum
      navigate('/forum');
    }, 1000);
  };

  // Se não estiver logado, não renderiza nada (já redirecionou)
  if (!usuario) {
    return null;
  }

  return (
    <div className="container criar-topico-page">
      <div className="criar-topico-header">
        <button className="btn btn-ghost" onClick={() => navigate('/forum')}>
          ← Voltar ao Fórum
        </button>
        <h1 className="page-title">📝 Criar Novo Tópico</h1>
      </div>

      <form className="criar-topico-form" onSubmit={handleSubmit}>
        {/* CATEGORIA */}
        <div className="form-group">
          <label htmlFor="categoria">Categoria *</label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="form-select"
            required
          >
            {categorias.filter(cat => cat !== "Todos").map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* TÍTULO */}
        <div className="form-group">
          <label htmlFor="titulo">Título *</label>
          <input
            id="titulo"
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="form-input"
            placeholder="Ex: Como resolver erro X em React?"
            maxLength={200}
            required
          />
          <span className="form-hint">{titulo.length}/200 caracteres</span>
        </div>

        {/* CONTEÚDO */}
        <div className="form-group">
          <label htmlFor="conteudo">Conteúdo *</label>
          <textarea
            id="conteudo"
            value={conteudo}
            onChange={(e) => setConteudo(e.target.value)}
            className="form-textarea"
            placeholder="Descreva sua dúvida, compartilhe seu projeto ou peça ajuda..."
            rows="8"
            required
          />
          <span className="form-hint">{conteudo.length} caracteres</span>
        </div>

        {/* TAGS */}
        <div className="form-group">
          <label htmlFor="tags">Tags</label>
          <div className="tags-input-wrapper">
            <div className="tags-lista">
              {tags.map((tag, index) => (
                <span key={index} className="tag-item">
                  {tag}
                  <button
                    type="button"
                    className="tag-remove"
                    onClick={() => handleRemoverTag(tag)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="tag-form">
              <input
                type="text"
                value={novaTag}
                onChange={(e) => setNovaTag(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAdicionarTag(e);
                  }
                }}
                className="tag-input"
                placeholder="Adicionar tag (ex: JavaScript, React)"
                maxLength={30}
              />
              <button 
                type="button" 
                className="btn btn-ghost btn-tag-add"
                onClick={handleAdicionarTag}
              >
                Adicionar
              </button>
            </div>
          </div>
          <span className="form-hint">Adicione tags para facilitar a busca (ex: JavaScript, React, Python)</span>
        </div>

        {/* UPLOAD DE IMAGEM */}
        <div className="form-group">
          <label htmlFor="imagem">Imagem (opcional)</label>
          {!imagemPreview ? (
            <div className="upload-area">
              <input
                type="file"
                id="imagem"
                accept="image/*"
                onChange={handleImagemChange}
                className="upload-input"
              />
              <label htmlFor="imagem" className="upload-label">
                <span className="upload-icon">📷</span>
                <span>Clique para fazer upload ou arraste uma imagem</span>
                <span className="upload-hint">PNG, JPG ou GIF (máx. 5MB)</span>
              </label>
            </div>
          ) : (
            <div className="imagem-preview-wrapper">
              <img src={imagemPreview} alt="Preview" className="imagem-preview" />
              <button
                type="button"
                className="btn btn-ghost btn-remover-imagem"
                onClick={handleRemoverImagem}
              >
                ✕ Remover Imagem
              </button>
            </div>
          )}
        </div>

        {/* BOTÕES */}
        <div className="form-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate('/forum')}
            disabled={enviando}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={enviando || !titulo.trim() || !conteudo.trim()}
          >
            {enviando ? 'Publicando...' : 'Publicar Tópico'}
          </button>
        </div>
      </form>
    </div>
  );
}

