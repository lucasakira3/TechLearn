// src/pages/LandingPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../css/landing-page.css";

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* HERO SECTION */}
      <section className="landing-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge"><i className="fas fa-graduation-cap"></i> TechLearn</div>
            <h1 className="hero-title">
              Techlearn
            </h1>
            <p className="hero-subtitle">
              Desenvolva suas habilidades técnicas e avance na sua carreira profissional
            </p>
            <p className="hero-description">
              Uma plataforma completa que combina o melhor do aprendizado online com uma comunidade ativa.
              Aprenda, pratique, compartilhe conhecimento e conecte-se com outros profissionais da área de tecnologia.
            </p>
            <div className="hero-ctas">
              <Link to="/cadastro" className="btn btn-primary btn-large">
                Começar Agora
              </Link>
              <Link to="/cursos" className="btn btn-ghost btn-large">
                Explorar Cursos
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">1.2k+</div>
                <div className="stat-label">Usuários Ativos</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">420+</div>
                <div className="stat-label">Cursos Disponíveis</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">85+</div>
                <div className="stat-label">Trilhas de Aprendizado</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE VOCÊ PODE APRENDER */}
      <section className="section-learn">
        <div className="container">
          <h2 className="section-title">O que você pode aprender</h2>
          <p className="section-subtitle">
            Explore uma ampla gama de tecnologias e habilidades profissionais
          </p>
          <div className="learn-grid">
            <div className="learn-card">
              <div className="learn-icon"><i className="fas fa-laptop-code"></i></div>
              <h3>Desenvolvimento Front-end</h3>
              <p>React, Vue, Angular, JavaScript, TypeScript, HTML, CSS e muito mais</p>
            </div>
            <div className="learn-card">
              <div className="learn-icon"><i className="fas fa-cogs"></i></div>
              <h3>Desenvolvimento Back-end</h3>
              <p>Node.js, Python, Java, PHP, APIs REST, bancos de dados e arquitetura</p>
            </div>
            <div className="learn-card">
              <div className="learn-icon"><i className="fas fa-mobile-alt"></i></div>
              <h3>Desenvolvimento Mobile</h3>
              <p>React Native, Flutter, iOS, Android e desenvolvimento multiplataforma</p>
            </div>
            <div className="learn-card">
              <div className="learn-icon"><i className="fas fa-palette"></i></div>
              <h3>Design & UX/UI</h3>
              <p>Figma, Design Thinking, prototipação, interfaces e experiência do usuário</p>
            </div>
            <div className="learn-card">
              <div className="learn-icon"><i className="fas fa-tools"></i></div>
              <h3>DevOps & Infraestrutura</h3>
              <p>Docker, Kubernetes, CI/CD, AWS, Azure, Linux e automação</p>
            </div>
            <div className="learn-card">
              <div className="learn-icon"><i className="fas fa-chart-bar"></i></div>
              <h3>Ciência de Dados</h3>
              <p>Python, Machine Learning, análise de dados, SQL e visualização</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section-features">
        <div className="container">
          <h2 className="section-title">Recursos da Plataforma</h2>
          <p className="section-subtitle">
            Tudo que você precisa para acelerar seu desenvolvimento profissional
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-book"></i></div>
              <h3>Cursos Completos</h3>
              <p>
                Acesse centenas de cursos com vídeos, materiais de apoio, exercícios práticos
                e quizzes para testar seu conhecimento.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-comments"></i></div>
              <h3>Comunidade Ativa</h3>
              <p>
                Participe de discussões, tire dúvidas, compartilhe projetos e conecte-se
                com outros desenvolvedores e profissionais da área.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-gamepad"></i></div>
              <h3>Gamificação</h3>
              <p>
                Ganhe XP, suba de nível, conquiste badges e acompanhe seu progresso de forma
                divertida e motivadora.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-certificate"></i></div>
              <h3>Certificados</h3>
              <p>
                Obtenha certificados reconhecidos ao concluir cursos e trilhas de aprendizado,
                validando suas habilidades.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-briefcase"></i></div>
              <h3>Oportunidades de Carreira</h3>
              <p>
                Acesse vagas de emprego, conecte-se com recrutadores e mostre seu perfil
                profissional para empresas.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-rocket"></i></div>
              <h3>Aprendizado Contínuo</h3>
              <p>
                Acompanhe suas últimas aulas, continue de onde parou e tenha acesso a
                recomendações personalizadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="section-cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Pronto para começar sua jornada?</h2>
            <p className="cta-description">
              Junte-se a milhares de profissionais que estão transformando suas carreiras
            </p>
            <div className="cta-buttons">
              <Link to="/cadastro" className="btn btn-primary btn-large">
                Criar Conta
              </Link>
              <Link to="/login" className="btn btn-ghost btn-large">
                Já tenho uma conta
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

