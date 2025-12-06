import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSessionUser } from "../utils/auth";
import { certificadosDB } from "../assets/certificados";
import { obterCursosConcluidos } from "../utils/userProgress";
import { getSessionUserEmail } from "../utils/auth";
import { downloadPDFCertificado } from "../utils/certificadoPDF";
import "../css/certificados.css";

export default function Certificados() {
  const navigate = useNavigate();
  const usuario = getSessionUser();
  const [copiado, setCopiado] = useState(null);

  if (!usuario) {
    navigate("/login");
    return null;
  }

  const email = getSessionUserEmail();
  const cursosConcluidos = email ? obterCursosConcluidos(email) : [];
  const idsConcluidos = cursosConcluidos.map(c => c.id);

  // Filtra certificados apenas dos cursos concluídos
  const certificados = idsConcluidos
    .map((cursoId) => certificadosDB[cursoId])
    .filter(Boolean);

  const handleDownload = (cert) => {
    downloadPDFCertificado(cert, usuario);
  };

  const handleCompartilhar = async (cert) => {
    const url = `${window.location.origin}/certificado/${cert.id}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Certificado: ${cert.titulo}`,
          text: `Concluí o curso ${cert.titulo} na Plataforma de Estudos!`,
          url: url
        });
      } catch (err) {
        // Usuário cancelou ou erro
        copiarLink(url, cert.id);
      }
    } else {
      copiarLink(url, cert.id);
    }
  };

  const copiarLink = (url, certId) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiado(certId);
      setTimeout(() => setCopiado(null), 2000);
    });
  };

  return (
    <div className="container certificados-page">
      <div className="certificados-header">
        <h1 className="certificados-title">
          <i className="fas fa-certificate"></i> Meus Certificados
        </h1>
        <p className="certificados-subtitle">
          {certificados.length > 0 
            ? `${certificados.length} certificado${certificados.length > 1 ? 's' : ''} conquistado${certificados.length > 1 ? 's' : ''}`
            : 'Continue aprendendo para conquistar seus certificados'}
        </p>
      </div>

      {certificados.length === 0 ? (
        <div className="certificados-vazio">
          <div className="certificados-vazio-icon">
            <i className="fas fa-certificate"></i>
          </div>
          <h3>Nenhum certificado ainda</h3>
          <p>Conclua cursos para receber seus certificados de conclusão.</p>
        </div>
      ) : (
        <div className="certificados-grid">
          {certificados.map((cert) => (
            <div key={cert.id} className="certificado-card">
              <div className="certificado-header">
                <div className="certificado-icon">
                  <i className="fas fa-certificate"></i>
                </div>
                <h3>{cert.titulo}</h3>
              </div>

              <div className="certificado-info">
                <div className="certificado-info-item">
                  <i className="fas fa-clock"></i>
                  <span>Carga Horária: {cert.cargaHoraria}h</span>
                </div>
                <div className="certificado-info-item">
                  <i className="fas fa-calendar"></i>
                  <span>Concluído em: {new Date().toLocaleDateString('pt-BR')}</span>
                </div>
                <div className="certificado-info-item">
                  <i className="fas fa-check-circle"></i>
                  <span>Certificado válido e reconhecido</span>
                </div>
              </div>

              <div className="certificado-acoes">
                <button
                  className="btn btn-primary btn-certificado"
                  onClick={() => navigate(`/certificado/${cert.id}`)}
                >
                  <i className="fas fa-eye"></i>
                  Ver Certificado
                </button>
                <button
                  className="btn btn-ghost btn-certificado"
                  onClick={() => handleDownload(cert)}
                  title="Download PDF"
                >
                  <i className="fas fa-download"></i>
                  Download
                </button>
                <button
                  className="btn btn-ghost btn-certificado"
                  onClick={() => handleCompartilhar(cert)}
                  title="Compartilhar"
                >
                  <i className="fas fa-share-alt"></i>
                  {copiado === cert.id ? 'Copiado!' : 'Compartilhar'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
