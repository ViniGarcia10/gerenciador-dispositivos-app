// src/Home.jsx
import { Link } from 'react-router-dom';
import "./styles.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* BARRA DE NAVEGAÇÃO */}
      <nav className="navbar">
        <div className="logo">
          <span style={{ color: '#4fc3f7' }}>⚡</span> IoT Manager
        </div>
        <div className="nav-links">
          <Link to="/timers" className="btn-nav outline">Temporizadores</Link>
          <Link to="/sistema" className="btn-nav filled">Acessar Sistema</Link>
        </div>
      </nav>

      {/* SEÇÃO HERO (PRINCIPAL) */}
      <header className="hero-section">
        <div className="hero-content">
          <h1>Controle Industrial & Geográfico</h1>
          <p>
            A solução completa para sua operação. Gerencie dispositivos IoT no mapa, 
            monitore sensores ESP32 e controle tempos de produção com nosso painel industrial.
          </p>
          
          <div className="hero-buttons">
            <Link to="/sistema">
              <button className="cta-button primary">
                🌍 Acessar Mapa & Dashboard
              </button>
            </Link>
            <Link to="/timers">
              <button className="cta-button secondary">
                ⏱️ Painel de Controle (Kiosk)
              </button>
            </Link>
          </div>
        </div>

        <div className="hero-image">
          {/* Ilustração Abstrata dos Módulos */}
          <div className="icon-grid">
            <div className="icon-box pulse">📡 <small>IoT</small></div>
            <div className="icon-box">🗺️ <small>GPS</small></div>
            <div className="icon-box">⏱️ <small>Timer</small></div>
            <div className="icon-box">⚙️ <small>Config</small></div>
          </div>
        </div>
      </header>

      {/* CARDS DE FUNCIONALIDADES */}
      <section className="features">
        <div className="feature-card">
          <div className="icon">📍</div>
          <h3>Geolocalização</h3>
          <p>Visualize e edite a posição exata dos seus dispositivos no mapa interativo.</p>
        </div>
        <div className="feature-card">
          <div className="icon">🏭</div>
          <h3>Controle Industrial</h3>
          <p>Painel de temporizadores dedicado com visualização de alto contraste (Dark Mode).</p>
        </div>
        <div className="feature-card">
          <div className="icon">☁️</div>
          <h3>Nuvem Segura</h3>
          <p>Sincronização em tempo real via Google Firebase com acesso remoto.</p>
        </div>
      </section>

      <footer className="home-footer">
        <p>© 2026 IoT Solutions - Rolim de Moura/RO</p>
      </footer>
    </div>
  );
};

export default Home;