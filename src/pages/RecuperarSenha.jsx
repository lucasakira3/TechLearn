// src/pages/RecuperarSenha.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function RecuperarSenha() {
    const [email, setEmail] = useState("");
    const [messageSent, setMessageSent] = useState(false);
    
    const handleRecuperar = (e) => {
        e.preventDefault();
        if (email) {
            setMessageSent(true);
            // Lógica real: Chamar API para enviar e-mail.
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h1 className="auth-title">{messageSent ? "Link Enviado" : "Recuperar Senha"}</h1>
                
                {!messageSent ? (
                    <>
                        <p className="auth-sub">
                            Insira seu e-mail abaixo. Enviaremos um link para redefinir sua senha.
                        </p>
                        <form className="auth-form" onSubmit={handleRecuperar}>
                            <label>E-mail</label>
                            <input
                                type="email"
                                placeholder="email@exemplo.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className="btn btn-primary auth-btn">
                                Enviar Link
                            </button>
                        </form>
                    </>
                ) : (
                    <div style={{ textAlign: 'center', padding: '20px 0' }}>
                        <p style={{ color: 'var(--accent-cyan)', fontWeight: '600' }}>
                            Enviamos um link para o seu e-mail:
                        </p>
                        <p style={{ fontWeight: '700', fontSize: '1.1rem', marginTop: '5px' }}>
                            {email}
                        </p>
                        <p className="muted" style={{ marginTop: '15px' }}>
                            Verifique sua caixa de entrada (e spam). O link expira em 24 horas.
                        </p>
                    </div>
                )}


                <p className="auth-footer">
                    <Link to="/login">← Voltar para o Login</Link>
                </p>

            </div>
        </div>
    );
}