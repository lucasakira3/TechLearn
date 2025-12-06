// src/App.jsx
import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { inicializarUsuariosExemplo } from "./utils/initUsers";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Login from "./pages/Login";
import IndexPage from "./pages/Index";
import CursosPage from "./pages/Cursos";
import CursoDetalhes from "./pages/CursoDetalhes";
import PerfilUsuario from "./pages/PerfilUsuario";
import CadastroPage from "./pages/Cadastro";
import Vagas from "./pages/Vagas.jsx";
import VagaDetalhes from "./pages/VagaDetalhes.jsx";
import RecuperarSenha from "./pages/RecuperarSenha.jsx";
import AulaPlayer from "./pages/AulaPlayer.jsx";
import Certificados from "./pages/Certificados";
import CertificadoModelo from "./pages/CertificadoModelo";
import Forum from "./pages/Forum.jsx";
import CriarTopico from "./pages/CriarTopico.jsx";
import TopicoDetalhes from "./pages/TopicoDetalhes.jsx";
import PerfilComunidade from "./pages/PerfilComunidade.jsx";
import TodasNotificacoes from "./pages/TodasNotificacoes.jsx";
import Busca from "./pages/Busca.jsx";

function AppRoutes() {
  const location = useLocation(); // Força re-render na troca de rota

  return (
    <Routes location={location}>
      <Route path="/" element={<IndexPage />} />
      <Route path="/cursos" element={<CursosPage />} />
      <Route path="/curso/:id" element={<CursoDetalhes />} />
      <Route path="/perfil" element={<PerfilUsuario />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<CadastroPage />} />
      <Route path="/vagas" element={<Vagas />} />
      <Route path="/vaga/:id" element={<VagaDetalhes />} />
      <Route path="/recuperar-senha" element={<RecuperarSenha />} />
      <Route path="/curso/:id/aula/:aulaId" element={<AulaPlayer />} />
      <Route path="/certificados" element={<Certificados />} />
      <Route path="/certificado/:id" element={<CertificadoModelo />} />
      <Route path="/forum" element={<Forum />} />
      <Route path="/forum/criar" element={<CriarTopico />} />
      <Route path="/forum/topico/:id" element={<TopicoDetalhes />} />
      <Route path="/forum/perfil/:email" element={<PerfilComunidade />} />
      <Route path="/forum/notificacoes" element={<TodasNotificacoes />} />
      <Route path="/busca" element={<Busca />} />
    </Routes>
  );
}

export default function App() {
  // Inicializar usuários de exemplo na primeira carga
  useEffect(() => {
    inicializarUsuariosExemplo();
  }, []);

  return (
    <div className="app-root">
      <Header />

      <main className="site-main">
        <AppRoutes />
      </main>

      <Footer />

    </div>
  );
}