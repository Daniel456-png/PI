import { useState } from 'react';
import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

export default function Coletores() {
  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('coletores');

  const coletoresLista = [
    {
      id: 1,
      nome: 'Carlos Ferreira',
      foto: '/assets/icons/coletor.svg',
      status: 'Online',
      nota: '4.8 (128 avaliaçoẽs)',
      especialidade: 'coleta hospitalar',
    },
    {
      id: 2,
      nome: 'Danilo Soares',
      foto: '/assets/icons/Danilo.svg',
      status: 'Online',
      nota: '5.0 (300 avaliaçoẽs)',
      especialidade: 'coleta hospitalar',
    },
  ];

  const coletoresFiltrados = coletoresLista.filter((coletor) =>
    coletor.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="coletores-container">
      <Header
        logo="/assets/icons/ColetoresHeader.svg"
        title="Coletores"
      />

      <main className="coletores-content">
        {/* Banner Superior */}
        <section className="coletores-banner">
          <img
            src="/assets/icons/ColetorBanner.svg"
            alt="Coletor ilustrado"
            className="banner-personagem"
          />
          <p className="banner-texto">
            Encontre profissionais qualificados para coleta de resíduos.
          </p>
          <img
            src="/assets/icons/ReciclagemBanner.svg"
            alt="Reciclagem"
            className="banner-reciclagem"
          />
        </section>

        {/* Barra de Pesquisa */}
        <div className="search-bar-wrapper">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0026d3"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Pesquise coletores...."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        {/* Botões de Categoria / Filtro */}
        <div className="filtros-grid">
          <button
            type="button"
            className={`filtro-btn ${categoriaAtiva === 'coletores' ? 'active' : ''}`}
            onClick={() => setCategoriaAtiva('coletores')}
          >
            <img src="/assets/icons/ColetoresCategoria.svg" alt="Coletores" />
            <span>Coletores</span>
          </button>

          <button
            type="button"
            className={`filtro-btn ${categoriaAtiva === 'localizacao' ? 'active' : ''}`}
            onClick={() => setCategoriaAtiva('localizacao')}
          >
            <img src="/assets/icons/Localizacao.svg" alt="Localização" />
            <span>Localização</span>
          </button>

          <button
            type="button"
            className={`filtro-btn ${categoriaAtiva === 'avaliacoes' ? 'active' : ''}`}
            onClick={() => setCategoriaAtiva('avaliacoes')}
          >
            <img src="/assets/icons/Estrela.svg" alt="Avaliações" />
            <span>Avaliaçoẽs</span>
          </button>

          <button
            type="button"
            className={`filtro-btn ${categoriaAtiva === 'filtro' ? 'active' : ''}`}
            onClick={() => setCategoriaAtiva('filtro')}
          >
            <img src="/assets/icons/Filtrar.svg" alt="Filtro" />
            <span>Filtro</span>
          </button>
        </div>

        {/* Lista de Cards dos Coletores */}
        <section className="coletores-lista">
          {coletoresFiltrados.map((coletor) => (
            <article key={coletor.id} className="coletor-card">
              <img
                src={coletor.foto}
                alt={coletor.nome}
                className="coletor-avatar"
              />

              <div className="coletor-detalhes">
                <div className="coletor-topo">
                  <h2>{coletor.nome}</h2>
                  <span className="status-online">{coletor.status}</span>
                </div>

                <div className="coletor-avaliacao">
                  <img src="/assets/icons/Estrela.svg" alt="Nota" />
                  <span>{coletor.nota}</span>
                </div>

                <div className="coletor-especialidade">
                  <img
                    src="/assets/icons/ColetaHospitalar.svg"
                    alt="Coleta hospitalar"
                  />
                  <span>{coletor.especialidade}</span>
                </div>
              </div>

              <div className="coletor-certificado">
                <img
                  src="/assets/icons/Certificado.svg"
                  alt="Certificado"
                />
                <span>Certificado</span>
              </div>
            </article>
          ))}
        </section>

        {/* Banner Institucional EcoHealth */}
        <section className="ecohealth-footer-banner">
          <img
            src="/assets/icons/LogoNova.svg"
            alt="EcoHealth"
            className="ecohealth-logo"
          />
          <p>Coletores capacitados e certificados pelo EcoHealth.</p>
        </section>
      </main>

      <Navbar />
    </div>
  );
}