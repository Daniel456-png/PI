import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

const modulos = [
  {
    id: 1,
    titulo: '1. Segurança em primeiro lugar',
    subtitulo: 'Princípios e boas práticas',
    status: 'Concluído',
    tipoStatus: 'concluido',
    icone: '/assets/icons/SegurançaTreinamento.svg',
    corCard: '#4eb3f6',
  },
  {
    id: 2,
    titulo: '2. Classificação de resíduos',
    subtitulo: 'Tipos, cores e identificação',
    status: 'Concluído',
    tipoStatus: 'concluido',
    icone: '/assets/icons/LixoTreinamento.svg',
    corCard: '#d9ec3a',
  },
  {
    id: 3,
    titulo: '3. Cuidado com rios e oceanos',
    subtitulo: 'Procedimentos seguros',
    status: 'Em andamento',
    tipoStatus: 'andamento',
    icone: '/assets/icons/PraiasTreinamento.svg',
    corCard: '#f49d56',
  },
  {
    id: 4,
    titulo: '4. Transporte químico',
    subtitulo: '',
    status: 'Bloqueado',
    tipoStatus: 'bloqueado',
    icone: '/assets/icons/LaboratorioTreinamento.svg',
    corCard: '#dcd5cc',
  },
  {
    id: 5,
    titulo: '5. Operação não queime o filme',
    subtitulo: 'Cinemas mais limpos e sustentaveis',
    status: 'Bloqueado',
    tipoStatus: 'bloqueado',
    icone: '/assets/icons/FarmaciaTreinamento.svg', // Ícone de fachada/prédio disponível na pasta
    corCard: '#dcd5cc',
  },
];

export default function Treinamento() {
  return (
    <div className="treinamento-container">
      <Header
        logo="/assets/icons/TreinamentoPage.svg"
        title="Treinamento"
      />

      <main className="treinamento-content">
        {/* Banner Superior */}
        <section className="banner-card">
          <div className="banner-left">
            <h2 className="banner-title">coleta segura de reíduos</h2>
            <p className="banner-subtitle">
              Aprenda práticas para<br />moldar o futuro
            </p>
            <img
              src="/assets/icons/lixo_home.svg"
              alt="Planeta"
              className="banner-globe-icon"
            />
          </div>

          <div className="banner-center">
            <img
              src="/assets/icons/PersonaTreinamento.svg"
              alt="Coletor"
              className="banner-persona"
            />
          </div>

          <div className="banner-right">
            <div className="progress-circle">
              <div className="progress-inner">
                <span className="progress-value">78<small>%</small></span>
                <span className="progress-label">CONCLUÍDO</span>
              </div>
            </div>
          </div>
        </section>

        {/* Faixa Escura: Seu percurso */}
        <section className="percurso-banner">
          <img
            src="/assets/icons/PassagemTreinamento.svg"
            alt="Rota"
            className="percurso-icon-left"
          />
          <h3 className="percurso-title">Seu percuso</h3>
          <img
            src="/assets/icons/entrega.svg"
            alt="Caminhão"
            className="percurso-icon-right"
          />
        </section>

        {/* Lista de Módulos */}
        <section className="modulos-section">
          <h4 className="modulos-count">5 módulos</h4>

          <div className="modulos-list">
            {modulos.map((modulo) => (
              <div
                key={modulo.id}
                className={`modulo-card ${modulo.tipoStatus}`}
                style={{ backgroundColor: modulo.corCard }}
              >
                <img
                  src={modulo.icone}
                  alt={modulo.titulo}
                  className="modulo-icon"
                />

                <div className="modulo-info">
                  <span className="modulo-titulo">{modulo.titulo}</span>
                  {modulo.subtitulo && (
                    <span className="modulo-subtitulo">{modulo.subtitulo}</span>
                  )}
                </div>

                <div className="modulo-status-area">
                  <span className={`modulo-status-text status-${modulo.tipoStatus}`}>
                    {modulo.status}
                  </span>
                  <div className="modulo-truck-wrapper">
                    <img
                      src="/assets/icons/entrega.svg"
                      alt="Status"
                      className="modulo-truck"
                    />
                    {modulo.tipoStatus === 'andamento' && (
                      <span className="badge-icon badge-sync">↻</span>
                    )}
                    {modulo.tipoStatus === 'bloqueado' && (
                      <span className="badge-icon badge-lock">🔒</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rodapé de Conclusão */}
        <section className="conclusao-section">
          <button className="btn-continuar">Continuar aprendendo</button>

          <div className="conclusao-box">
            <h4 className="conclusao-title">Concluíndo módulos</h4>
            <div className="conclusao-icons">
              <img src="/assets/icons/treinamento.svg" alt="Livros" />
              <img src="/assets/icons/SegurançaTreinamento.svg" alt="Segurança" />
              <img src="/assets/icons/LixoTreinamento.svg" alt="Classificação" />
              <img src="/assets/icons/PraiasTreinamento.svg" alt="Rios e Oceanos" />
              <img src="/assets/icons/LaboratorioTreinamento.svg" alt="Químico" />
              <img src="/assets/icons/FarmaciaTreinamento.svg" alt="Cinema" />
            </div>
          </div>
        </section>
      </main>

      <Navbar />
    </div>
  );
}