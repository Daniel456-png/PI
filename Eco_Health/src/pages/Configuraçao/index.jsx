import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

const funcoesItems = [
  {
    id: 'fale-conosco',
    label: 'Fale Conosco',
    icon: '/assets/icons/FaleConosco.svg',
  },
  {
    id: 'notificar-erro',
    label: 'Notificar Erro',
    icon: '/assets/icons/NotificarErro.svg',
  },
  {
    id: 'idioma',
    label: 'Idioma',
    icon: '/assets/icons/Idioma.svg',
  },
  {
    id: 'editar-perfil',
    label: 'Editar Perfil',
    icon: '/assets/icons/EditarPerfil.svg',
  },
  {
    id: 'gps',
    label: 'GPS',
    icon: '/assets/icons/GPS.svg',
  },
  {
    id: 'adicionar',
    label: 'Adicionar',
    icon: '/assets/icons/SaberMais.svg',
  },
];

export default function Configuracao() {
  return (
    <div className="config-page">
      <Header
        logo="/assets/icons/Configuracao_Page.svg"
        title="configuração"
      />

      <main className="config-content">
        {/* Badge "Funções" */}
        <div className="config-badge">Funções</div>

        {/* Container Escuro com Grade de Ícones */}
        <section className="config-funcoes-box" aria-label="Funções">
          <div className="config-funcoes-grid">
            {funcoesItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="config-icon-card"
                title={item.label}
                aria-label={item.label}
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  className="config-icon-img"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Card GPS em Tempo Real */}
        <section className="config-feature-card">
          <h2 className="config-feature-title">Gps em Tempo Real</h2>
          <img
            src="/assets/icons/GPSTempoReal.svg"
            alt="Gps em Tempo Real"
            className="config-gps-img"
          />
        </section>

        {/* Card Acessar local */}
        <section className="config-local-card">
          <h2 className="config-local-title">Acessar local</h2>
          <img
            src="/assets/icons/entrega.svg"
            alt="Acessar local"
            className="config-local-img"
          />
        </section>
      </main>

      <Navbar />
    </div>
  );
}