// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrarSessao, setLembrarSessao] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const res = loginUser({ email, senha, remember: lembrarSessao });
    if (res.ok) {
      setFeedbackMessage({ type: 'success', text: `Bem-vindo! Login simulado com sucesso para ${email}.` });
      
      // Disparar evento customizado para atualizar Header imediatamente
      window.dispatchEvent(new CustomEvent('userLogin'));
      
      // Navegar para a home após login
      navigate("/", { replace: true });
    } else {
      setFeedbackMessage({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1 className="login-title">Entrar</h1>
        <p className="login-sub">Acesse sua conta para continuar estudando</p>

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

        <form onSubmit={handleLogin} className="login-form">
          <label>E-mail</label>
          <input
            type="email"
            placeholder="seuemail@email.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setFeedbackMessage(null); }}
            required
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="••••••••"
            value={senha}
            onChange={(e) => { setSenha(e.target.value); setFeedbackMessage(null); }}
            required
          />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.9rem", marginTop: "-6px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--muted)", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={lembrarSessao}
                onChange={(e) => setLembrarSessao(e.target.checked)}
                style={{ width: "auto", margin: 0 }}
              />
              Lembrar sessão
            </label>
            <Link to="/recuperar-senha" className="login-link" style={{ fontSize: "0.9rem", textDecoration: "underline" }}>
              Esqueceu a senha?
            </Link>
          </div>

          <button className="btn btn-primary login-btn" type="submit">
            Entrar
          </button>
        </form>

        <p className="login-bottom-text">
          Não tem uma conta?
          <Link to="/cadastro" className="login-link"> Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
