// src/pages/Cadastro.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../utils/auth";

export default function CadastroPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = registerUser({ nome, email, senha });
    if (res.ok) {
      setFeedbackMessage({ type: "success", text: res.message });
      // opcional: redirecionar para login após alguns instantes
      setTimeout(() => {
        navigate("/login");
      }, 900);
    } else {
      setFeedbackMessage({ type: "error", text: res.message });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Criar conta</h1>
        <p className="auth-sub">Bem-vindo! Preencha seus dados para começar.</p>

        {feedbackMessage && (
          <div style={{
            padding: '12px',
            borderRadius: '10px',
            marginBottom: '15px',
            background: feedbackMessage.type === 'success' ? '#43d9ad20' : '#ff6b6b20',
            color: feedbackMessage.type === 'success' ? 'var(--accent-cyan)' : '#ff6b6b',
            border: '1px solid ' + (feedbackMessage.type === 'success' ? 'var(--accent-cyan)' : '#ff6b6b') + '50'
          }}>
            {feedbackMessage.text}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Nome completo</label>
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => { setNome(e.target.value); setFeedbackMessage(null); }}
            required
          />

          <label>E-mail</label>
          <input
            type="email"
            placeholder="email@exemplo.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setFeedbackMessage(null); }}
            required
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="********"
            value={senha}
            onChange={(e) => { setSenha(e.target.value); setFeedbackMessage(null); }}
            required
          />

          <button type="submit" className="btn btn-primary auth-btn">
            Criar conta
          </button>
        </form>

        <p className="auth-footer">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
