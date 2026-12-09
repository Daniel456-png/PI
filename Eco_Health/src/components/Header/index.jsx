import { useNavigate, useLocation } from 'react-router-dom';
import './index.css';

export default function Header({ logo, title, showBack }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isHome =
    location.pathname === '/' || location.pathname.toLowerCase() === '/home';

  // Exibe o botão de voltar em todas as telas internas automaticamente,
  // mas permite sobrescrever com showBack={true} ou showBack={false}
  const exibirVoltar = showBack !== undefined ? showBack : !isHome;

  const handleVoltar = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <header className="eco-header">
      <div className="eco-header-container">
        <div className="eco-header-esquerda">
          {exibirVoltar && (
            <button
              type="button"
              className="eco-btn-voltar"
              onClick={handleVoltar}
              aria-label="Voltar para a tela anterior"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {logo && (
            <div className="eco-header-logo-badge">
              <img src={logo} alt="" aria-hidden="true" />
            </div>
          )}

          <h1 className="eco-header-titulo">{title}</h1>
        </div>
      </div>
    </header>
  );
}