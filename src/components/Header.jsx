import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSessionUser, logout } from "../utils/auth";
import Notificacoes from "./Notificacoes";
import SearchBar from "./SearchBar";
import Logo from "../assets/logo.png"

export default function Header() {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = () => {
      setUsuario(getSessionUser());
    };

    loadUser();

    // Escutar mudanças no localStorage para atualizar quando fizer login/logout (apenas entre abas)
    const handleStorageChange = (e) => {
      // Só atualiza se a mudança for na chave de sessão
      if (e.key === 'gs2_session' || e.key === null) {
        loadUser();
      }
    };

    // Escutar evento customizado de login/logout
    const handleUserLogin = () => {
      // Atualizar imediatamente sem delay
      loadUser();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userLogin', handleUserLogin);
    window.addEventListener('userLogout', handleUserLogin);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userLogin', handleUserLogin);
      window.removeEventListener('userLogout', handleUserLogin);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setUsuario(null);

    // Disparar evento customizado para atualizar outros componentes
    window.dispatchEvent(new CustomEvent('userLogout'));

    navigate('/', { replace: true });
  };

  return (
    <header className="site-header">
      <div className="header-inner container">

        {/* Marca */}
        <div className="brand-wrap">
          <div className="brand-badge"><img className="img-responsive" width={40} height={40} src={Logo} /></div>
          <h1 className="brand">Techlearn</h1>
        </div>

        {/* NAV REORGANIZADA */}
        <nav className="nav-actions">

          <div className="nav-left">
            <Link to="/" className="btn btn-ghost">Início</Link>
            <Link to="/cursos" className="btn btn-ghost">Cursos</Link>
            <Link to="/forum" className="btn btn-ghost">Comunidade</Link>

            {usuario && <SearchBar />}
          </div>

          <div className="nav-right">
            {usuario ? (
              <>
                <Notificacoes />
                <Link to="/perfil" className="btn btn-ghost">Meu Perfil</Link>
                <Link to="/vagas" className="btn btn-ghost">Vagas</Link>
                <div className="user-menu">
                  <span className="user-name">{usuario.nome}</span>
                  <button
                    onClick={handleLogout}
                    className="btn btn-ghost btn-logout"
                  >
                    Sair
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/vagas" className="btn btn-ghost">Vagas</Link>
                <Link to="/login" className="btn btn-login-highlight">Entrar</Link>
              </>
            )}
          </div>

        </nav>

      </div>
    </header>
  );
}
