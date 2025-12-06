// src/pages/PerfilUsuario.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getSessionUser,
  getSessionUserEmail,
  updateUser,
  deleteUser,
  logout,
} from "../utils/auth";
import { 
  calcularXPTotal, 
  obterCursosAtivos, 
  obterCursosConcluidos 
} from "../utils/userProgress";

const styles = `
  .perfil-container {
    display: grid;
    grid-template-columns: 350px 1fr;
    gap: 24px;
    padding-bottom: 40px;
    width: 20%;
  }

  @media (max-width: 900px) {
    .perfil-container {
      grid-template-columns: 1fr;
    }
  }

  .profile-card {
    background: #1a1d26;
    border: 1px solid #2d3748;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
    width: 100%;
  }
  
  .profile-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #8b5cf6, #3b82f6);
  }

  .profile-header-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 20px;
  }

  .big-avatar-wrapper {
    width: 120px;
    height: 120px;
    margin-bottom: 16px;
    border-radius: 50%;
    padding: 4px;
    background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
  }

  .big-avatar {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid #1a1d26;
    background: #2d3748;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    font-weight: bold;
    color: #fff;
    text-transform: uppercase;
  }

  .profile-name { font-size: 1.5rem; font-weight: 700; color: #fff; margin: 0; }
  .profile-email { color: #9ca3af; font-size: 0.9rem; margin-top: 4px; }

  .stats-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
    margin-top: 20px;
    width: 100%;
  }

  .mini-stat {
    background: #232936;
    border-radius: 12px;
    padding: 12px;
    text-align: center;
    border: 1px solid #374151;
    transition: transform 0.2s;
  }
  
  .mini-stat:hover { transform: translateY(-2px); border-color: #4b5563; }
  .mini-stat-value { display: block; font-size: 1.2rem; font-weight: bold; color: #60a5fa; }
  .mini-stat-label { font-size: 0.75rem; color: #9ca3af; }

  .action-btn {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 8px;
    color: #d1d5db;
    cursor: pointer;
    font-size: 0.95rem;
    text-align: left;
    transition: all 0.2s;
  }

  .action-btn i { width: 20px; text-align: center; color: #8b5cf6; }
  .action-btn:hover { background: rgba(255, 255, 255, 0.05); color: #fff; }
  .action-btn.delete { color: #f87171; }
  .action-btn.delete i { color: #f87171; }
  .action-btn.delete:hover { background: rgba(248, 113, 113, 0.1); }

  .dashboard-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-bottom: 24px;
    width: 100%;
  }
  
  @media (max-width: 768px) {
    .dashboard-grid { grid-template-columns: 1fr; }
  }

  .chart-title { font-size: 1.1rem; margin-bottom: 16px; font-weight: 600; color: #e2e8f0; }

  .radar-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 220px;
    width: 100%;
  }

  .line-chart-container {
    width: 100%;
    height: 220px;
    display: flex;
    align-items: flex-end;
    padding-bottom: 20px;
    position: relative;
  }

  .bar-chart {
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    height: 200px;
    padding-top: 20px;
    width: 100%;
  }
  .bar-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 40px;
    flex-grow: 1;
  }
  .bar {
    width: 60%;
    background: linear-gradient(180deg, #d8b4fe 0%, #a855f7 100%);
    border-radius: 4px;
    transition: height 1s ease;
  }
  .bar-label { font-size: 0.8rem; color: #9ca3af; }

  .donut-chart-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    height: 200px;
    width: 100%;
  }
  .donut-chart {
    width: 160px;
    height: 160px;
    min-width: 160px;
    min-height: 160px;
    border-radius: 50%;
    background: conic-gradient(
      #8b5cf6 0% 40%, 
      #3b82f6 40% 70%, 
      #10b981 70% 100% 
    );
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .donut-hole {
    width: 110px;
    height: 110px;
    background: #1a1d26;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .donut-legend {
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 0.9rem;
    color: #cbd5e1;
  }
  .legend-item { display: flex; align-items: center; gap: 8px; }
  .dot { width: 10px; height: 10px; border-radius: 50%; }

  .badge-container { display: flex; flex-wrap: wrap; gap: 12px; width: 100%; }
  
  .achievement-badge {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    border-radius: 12px;
    font-size: 0.95rem;
    font-weight: 500;
    flex: 1 1 calc(50% - 12px);
    transition: all 0.2s;
  }
  .badge-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
  }
`;

function DashboardInterno({ user }) {
  return (
    <>
      <div className="dashboard-grid">
        
        <div className="profile-card" style={{marginBottom: 0}}>
          <h4 className="chart-title">Habilidades</h4>
          <div className="radar-container">
            <svg width="100%" height="100%" viewBox="-20 -20 140 140" preserveAspectRatio="xMidYMid meet">
               <polygon points="50,10 90,40 80,90 20,90 10,40" fill="rgba(139, 92, 246, 0.2)" stroke="#8b5cf6" strokeWidth="2" />
               <line x1="50" y1="50" x2="50" y2="10" stroke="#374151" strokeWidth="0.5" />
               <line x1="50" y1="50" x2="90" y2="40" stroke="#374151" strokeWidth="0.5" />
               <line x1="50" y1="50" x2="80" y2="90" stroke="#374151" strokeWidth="0.5" />
               <line x1="50" y1="50" x2="20" y2="90" stroke="#374151" strokeWidth="0.5" />
               <line x1="50" y1="50" x2="10" y2="40" stroke="#374151" strokeWidth="0.5" />
               
               <text x="50" y="5" fontSize="8" fill="#9ca3af" textAnchor="middle" style={{fontWeight: 'bold'}}>React</text>
               <text x="100" y="40" fontSize="8" fill="#9ca3af" textAnchor="start" style={{fontWeight: 'bold'}}>Node</text>
               <text x="80" y="105" fontSize="8" fill="#9ca3af" textAnchor="middle" style={{fontWeight: 'bold'}}>Cloud</text>
               <text x="20" y="105" fontSize="8" fill="#9ca3af" textAnchor="middle" style={{fontWeight: 'bold'}}>UX/UI</text>
               <text x="0" y="40" fontSize="8" fill="#9ca3af" textAnchor="end" style={{fontWeight: 'bold'}}>SQL</text>
            </svg>
          </div>
        </div>

        <div className="profile-card" style={{marginBottom: 0}}>
          <h4 className="chart-title">Evolução Semanal</h4>
          <div className="line-chart-container">
             <svg width="100%" height="100%" viewBox="0 0 300 150" preserveAspectRatio="none">
               <line x1="0" y1="150" x2="300" y2="150" stroke="#374151" strokeWidth="1" />
               <line x1="0" y1="100" x2="300" y2="100" stroke="#374151" strokeWidth="0.5" strokeDasharray="4" />
               <line x1="0" y1="50" x2="300" y2="50" stroke="#374151" strokeWidth="0.5" strokeDasharray="4" />
               
               <polyline 
                 points="0,150 50,120 100,80 150,90 200,40 250,20 300,10" 
                 fill="none" 
                 stroke="#2dd4bf" 
                 strokeWidth="3" 
                 strokeLinecap="round"
               />
               <circle cx="50" cy="120" r="3" fill="#2dd4bf" />
               <circle cx="100" cy="80" r="3" fill="#2dd4bf" />
               <circle cx="150" cy="90" r="3" fill="#2dd4bf" />
               <circle cx="200" cy="40" r="3" fill="#2dd4bf" />
               <circle cx="250" cy="20" r="3" fill="#2dd4bf" />
               <circle cx="300" cy="10" r="3" fill="#2dd4bf" />
             </svg>
             <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#6b7280', padding: '0 10px'}}>
               <span>Seg</span><span>Qua</span><span>Sex</span><span>Dom</span>
             </div>
          </div>
        </div>

        <div className="profile-card" style={{marginBottom: 0}}>
          <h4 className="chart-title">Progresso das Trilhas</h4>
          <div className="bar-chart">
            <div className="bar-col">
              <div className="bar" style={{height: '80%', background: '#c084fc'}}></div>
              <span className="bar-label">Front</span>
            </div>
            <div className="bar-col">
              <div className="bar" style={{height: '45%', background: '#60a5fa'}}></div>
              <span className="bar-label">Back</span>
            </div>
            <div className="bar-col">
              <div className="bar" style={{height: '60%', background: '#34d399'}}></div>
              <span className="bar-label">Mobile</span>
            </div>
            <div className="bar-col">
              <div className="bar" style={{height: '20%', background: '#f472b6'}}></div>
              <span className="bar-label">DevOps</span>
            </div>
          </div>
        </div>

        <div className="profile-card" style={{marginBottom: 0}}>
          <h4 className="chart-title">Distribuição de Estudos</h4>
          <div className="donut-chart-wrapper">
             <div className="donut-chart">
               <div className="donut-hole">
                 <span style={{fontSize: '1.6rem', fontWeight: 'bold', color: '#fff'}}>42h</span>
                 <span style={{fontSize: '0.8rem', color: '#94a3b8'}}>Total</span>
               </div>
             </div>
             <div className="donut-legend">
               <div className="legend-item">
                 <div className="dot" style={{background: '#8b5cf6', height:"5px"}}></div>
                 <span>Frontend (40%)</span>
               </div>
               <div className="legend-item">
                 <div className="dot" style={{background: '#3b82f6', height:"5px"}}></div>
                 <span>Backend (30%)</span>
               </div>
               <div className="legend-item">
                 <div className="dot" style={{background: '#10b981', height:"5px"}}></div>
                 <span>DevOps (30%)</span>
               </div>
             </div>
          </div>
        </div>

      </div>
    </>
  );
}

function ConfigForm({ action, onClose, onSuccess, initial = {} }) {
  if (!action) return null;

  const titleMap = {
    name_bio: "Editar Perfil",
    avatar: "Alterar Foto",
    password: "Segurança",
    delete: "Zona de Perigo",
  };

  const [name, setName] = useState(initial.name || "");
  const [bio, setBio] = useState(initial.bio || "");
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(initial.avatar || null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    setName(initial.name || "");
    setBio(initial.bio || "");
    setFile(null);
    setFilePreview(initial.avatar || null);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }, [action, initial.name, initial.bio, initial.avatar]);

  useEffect(() => {
    let cancelled = false;
    if (!file) {
      setFilePreview(initial.avatar || null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => !cancelled && setFilePreview(reader.result);
    reader.onerror = () => !cancelled && setFilePreview(null);
    reader.readAsDataURL(file);
    return () => { cancelled = true; try { reader.abort(); } catch {} };
  }, [file, initial.avatar]);

  const handleSubmit = (e) => {
    e.preventDefault();
    switch (action) {
      case "name_bio":
        onSuccess("name_bio", { name: name.trim(), bio: bio.trim() });
        break;
      case "avatar":
        if (file && filePreview) onSuccess("avatar", { fileName: file.name, fileDataUrl: filePreview });
        else onSuccess("avatar", {});
        break;
      case "password":
        if (!currentPassword || !newPassword || !confirmPassword) { alert("Preencha todos os campos."); return; }
        if (newPassword !== confirmPassword) { alert("Senhas não coincidem."); return; }
        onSuccess("password", { currentPassword, newPassword });
        break;
      default: break;
    }
    onClose();
  };

  const renderFormContent = () => {
    switch (action) {
      case "name_bio":
        return (
          <>
            <label>Nome</label>
            <input type="text" className="search" value={name} onChange={(e) => setName(e.target.value)} />
            <label>Bio</label>
            <textarea className="search" rows="3" style={{ resize: "none" }} value={bio} onChange={(e) => setBio(e.target.value)} />
          </>
        );
      case "avatar":
        return (
          <>
            <div style={{textAlign: 'center', marginBottom: 15}}>
              {filePreview ? (
                <img src={filePreview} alt="Preview" style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-cyan)' }} />
              ) : (
                <div style={{ width: 100, height: 100, borderRadius: '50%', background: '#333', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Sem foto</div>
              )}
            </div>
            <input type="file" accept="image/png, image/jpeg" className="search" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          </>
        );
      case "password":
        return (
          <>
            <label>Senha Atual</label>
            <input type="password" className="search" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            <label>Nova Senha</label>
            <input type="password" className="search" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            <label>Confirmar</label>
            <input type="password" className="search" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </>
        );
      case "delete":
        return (
          <div style={{ textAlign: "center", padding: 20 }}>
            <p className="muted" style={{marginBottom: 20}}>Ação irreversível.</p>
            <button type="button" className="btn btn-primary" style={{ background: "#ff6b6b", width: '100%' }} onClick={() => { if (window.confirm("Confirmar?")) { onSuccess("delete"); } onClose(); }}>
              Excluir Conta
            </button>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="profile-card" style={{ marginTop: 20, animation: 'fadeIn 0.3s' }}>
      <h3 style={{marginBottom: 20}}>{titleMap[action]}</h3>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        {renderFormContent()}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 10 }}>
          {action !== "delete" && <button type="submit" className="btn btn-primary">Salvar</button>}
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}

export default function PerfilUsuario() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [activeAction, setActiveAction] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const [xpTotal, setXpTotal] = useState(0);
  const [cursosAtivosCount, setCursosAtivosCount] = useState(0);
  const [cursosConcluidosCount, setCursosConcluidosCount] = useState(0);

  useEffect(() => {
    const session = getSessionUser();
    if (!session) { navigate("/login"); return; }
    setUsuario(session);
    
    const email = getSessionUserEmail();
    if (email) {
      setXpTotal(calcularXPTotal(email));
      setCursosAtivosCount(obterCursosAtivos(email).length);
      setCursosConcluidosCount(obterCursosConcluidos(email).length);
    }
  }, [navigate]);

  const handleActionClick = (action) => {
    setFeedbackMessage(null);
    setActiveAction(action);
  };

  const handleSuccess = (actionKey, payload = {}) => {
    if (!usuario) return;
    const userEmail = getSessionUserEmail();
    if (!userEmail) { navigate("/login"); return; }

    let message = "";
    if (actionKey === "name_bio") {
      const updates = {};
      if (payload.name?.trim()) updates.nome = payload.name.trim();
      if (payload.bio?.trim()) updates.bio = payload.bio.trim();
      const res = updateUser(userEmail, updates);
      if (res.ok) { setUsuario(res.user); message = "Perfil atualizado!"; }
    } else if (actionKey === "avatar") {
      if (payload.fileDataUrl) {
        const res = updateUser(userEmail, { avatar: payload.fileDataUrl });
        if (res.ok) { setUsuario(res.user); message = "Foto atualizada!"; }
      }
    } else if (actionKey === "password") {
      const salt = "gs2_salt_v1";
      const checkHash = btoa(`${salt}:${payload.currentPassword}`);
      if (usuario.senhaHash !== checkHash) { setFeedbackMessage({ type: "error", text: "Senha incorreta." }); return; }
      const newHash = btoa(`${salt}:${payload.newPassword}`);
      const res = updateUser(userEmail, { senhaHash: newHash });
      if (res.ok) { setUsuario(res.user); message = "Senha alterada."; }
    } else if (actionKey === "delete") {
      const res = deleteUser(userEmail);
      if (res.ok) { logout(); navigate("/login"); return; }
    }
    setFeedbackMessage({ type: "success", text: message });
    setActiveAction(null);
  };

  if (!usuario) return null;

  return (
    <div className="container">
      <style>{styles}</style>

      <div style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="page-title">Meu Perfil</h1>
        {feedbackMessage && (
          <div style={{ padding: "8px 16px", borderRadius: 8, background: feedbackMessage.type === "success" ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)", color: feedbackMessage.type === "success" ? "#34d399" : "#f87171", fontSize: "0.9rem" }}>
            {feedbackMessage.text}
          </div>
        )}
      </div>

      <div className="perfil-container">
        <div className="perfil-left">
          
          <div className="profile-card">
            <div className="profile-header-content">
              <div className="big-avatar-wrapper">
                {usuario.avatar ? (
                  <img src={usuario.avatar} alt="Profile" className="big-avatar" style={{fontSize: 0}} />
                ) : (
                  <div className="big-avatar">
                    {usuario.nome ? usuario.nome[0].toUpperCase() : "U"}
                  </div>
                )}
              </div>
              <h2 className="profile-name">{usuario.nome}</h2>
              <p className="profile-email">{usuario.email}</p>
              
              <div className="stats-grid">
                 <div className="mini-stat">
                    <span className="mini-stat-value">{xpTotal}</span>
                    <span className="mini-stat-label">XP</span>
                 </div>
                 <div className="mini-stat">
                    <span className="mini-stat-value">{cursosConcluidosCount}</span>
                    <span className="mini-stat-label">Concluídos</span>
                 </div>
                 <div className="mini-stat">
                    <span className="mini-stat-value">{cursosAtivosCount}</span>
                    <span className="mini-stat-label">Ativos</span>
                 </div>
              </div>
            </div>
            
            <div style={{marginTop: 20, borderTop: '1px solid #2d3748', paddingTop: 20}}>
                <p className="muted" style={{fontSize: '0.9rem', fontStyle: 'italic', textAlign: 'center'}}>
                    "{usuario.bio || "Olá! Sou um estudante apaixonado por tecnologia."}"
                </p>
            </div>
          </div>

          <div className="profile-card">
            <h3 style={{marginBottom: 15, fontSize: '1.1rem'}}>Gerenciar Conta</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <button className="action-btn" onClick={() => handleActionClick("name_bio")}>
                  <i className="fas fa-pen"></i> Editar perfil
                </button>
                <button className="action-btn" onClick={() => handleActionClick("avatar")}>
                  <i className="fas fa-camera"></i> Alterar foto
                </button>
                <button className="action-btn" onClick={() => handleActionClick("password")}>
                  <i className="fas fa-shield-alt"></i> Segurança
                </button>
                <button className="action-btn" onClick={() => navigate("/certificados")}>
                  <i className="fas fa-scroll"></i> Meus Certificados
                </button>
                <div style={{height: 1, background: '#2d3748', margin: '8px 0'}}></div>
                <button className="action-btn delete" onClick={() => handleActionClick("delete")}>
                  <i className="fas fa-trash-alt"></i> Excluir conta
                </button>
            </div>
          </div>

          <ConfigForm
            action={activeAction}
            initial={{ name: usuario.nome, bio: usuario.bio, avatar: usuario.avatar }}
            onClose={() => setActiveAction(null)}
            onSuccess={handleSuccess}
          />
        </div>

        <div className="perfil-right">
          
          <DashboardInterno user={usuario} />

          <div className="profile-card" style={{marginTop: 0}}>
            <h3 style={{marginBottom: 20}}>🏆 Conquistas Desbloqueadas</h3>
            <div className="badge-container">
                <div className="achievement-badge" style={{background: 'rgba(250, 204, 21, 0.1)', border: '1px solid rgba(250, 204, 21, 0.3)', color: '#facc15'}}>
                    <div className="badge-icon-box" style={{background: 'rgba(250, 204, 21, 0.2)'}}>
                      <i className="fas fa-calendar-check"></i>
                    </div>
                    <div>
                        <div>Estudante Consistente</div>
                        <div style={{fontSize: '0.75rem', opacity: 0.8}}>Acessou 7 dias seguidos</div>
                    </div>
                </div>

                <div className="achievement-badge" style={{background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)', color: '#4ade80'}}>
                    <div className="badge-icon-box" style={{background: 'rgba(34, 197, 94, 0.2)'}}>
                      <i className="fas fa-tachometer-alt"></i>
                    </div>
                    <div>
                        <div>Produtividade Alta</div>
                        <div style={{fontSize: '0.75rem', opacity: 0.8}}>Completou 2 módulos</div>
                    </div>
                </div>

                <div className="achievement-badge" style={{background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', color: '#60a5fa'}}>
                    <div className="badge-icon-box" style={{background: 'rgba(59, 130, 246, 0.2)'}}>
                      <i className="fab fa-react"></i>
                    </div>
                    <div>
                        <div>Mestre do React</div>
                        <div style={{fontSize: '0.75rem', opacity: 0.8}}>Finalizou o curso básico</div>
                    </div>
                </div>

                <div className="achievement-badge" style={{background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', color: '#c084fc'}}>
                    <div className="badge-icon-box" style={{background: 'rgba(168, 85, 247, 0.2)'}}>
                      <i className="fas fa-comments"></i>
                    </div>
                    <div>
                        <div>Comentarista</div>
                        <div style={{fontSize: '0.75rem', opacity: 0.8}}>Participou do fórum</div>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}