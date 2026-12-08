import { useState } from 'react';
import Header from '../../components/Header/index.jsx';
import BannerHome from '../../components/BannerHome/index.jsx';
import ColetoresHome from '../../components/ColetoresHome/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import ButtonMenuHome from '../../components/ButtonMenuHome/index.jsx';
import './index.css';

const BOTOES_MENU = [
  {
    id: 'rastreabilidade',
    icon: 'rastreabilidade',
    desc: 'Acompanhe o destino dos resíduos.',
    route: '/Rastreabilidade',
  },
  {
    id: 'qrcode',
    icon: 'Qr code',
    desc: 'Digitalize a seletividade do seu lixo.',
    route: '/Qrcode',
  },
  {
    id: 'treinamento',
    icon: 'treinamento',
    desc: 'Acesse cursos e materiais educativos.',
    route: '/Treinamento',
  },
  {
    id: 'calendario',
    icon: 'calendario',
    desc: 'Veja coletas, eventos e prazos.',
    route: '/calendario',
  },
  {
    id: 'triagem',
    icon: 'triagem',
    desc: 'Classifique os resíduos corretamente.',
    route: '/Triagem',
  },
  {
    id: 'armazenamento',
    icon: 'armazenamento',
    desc: 'Gerencie o armazenamento de resíduos.',
    route: '/armazenamento',
  },
];

const COLETORES_DISPONIVEIS = [
  {
    id: 1,
    nome: 'Alberto',
    avatar: 'coletor',
    cidade: 'Recife',
    telefone: '(81) 9786 8347',
    pesoColetado: '48kg',
    entregasRealizadas: 12,
    disponivel: true,
  },
  {
    id: 2,
    nome: 'Julia',
    avatar: 'coletora',
    cidade: 'Piedade',
    telefone: '(81) 1330 7751',
    pesoColetado: '14kg',
    entregasRealizadas: 25,
    disponivel: true,
  },
];

export default function Home() {
  const [coletorSelecionadoId, setColetorSelecionadoId] = useState(null);

  return (
    <div className="home-page">
      <Header
        logo="/assets/icons/logo_header.svg"
        title="EcoHealth"
      />

      <div className="home-banner-wrap">
        <BannerHome />
      </div>

      <main className="home-main">
        {/* Seção: Principais funções */}
        <section className="home-section" aria-labelledby="titulo-funcoes">
          <div className="home-section-header">
            <h2 id="titulo-funcoes">Principais funções</h2>
          </div>

          <div className="home-funcoes-grid">
            {BOTOES_MENU.map((botao) => (
              <ButtonMenuHome
                key={botao.id}
                icon={botao.icon}
                desc={botao.desc}
                route={botao.route}
              />
            ))}
          </div>
        </section>

        {/* Seção: Coletores disponíveis */}
        <section className="home-section" aria-labelledby="titulo-coletores">
          <div className="home-section-header">
            <h2 id="titulo-coletores">Coletores disponíveis</h2>
          </div>

          <div className="home-coletores-grid">
            {COLETORES_DISPONIVEIS.map((item) => (
              <div
                key={item.id}
                className={`home-coletor-slot ${
                  coletorSelecionadoId === item.id ? 'is-selected' : ''
                }`}
                onClick={() => setColetorSelecionadoId(item.id)}
              >
                <ColetoresHome
                  id={item.id}
                  nome={item.nome}
                  avatar={item.avatar}
                  cidade={item.cidade}
                  telefone={item.telefone}
                  pesoColetado={item.pesoColetado}
                  entregasRealizadas={item.entregasRealizadas}
                  disponivel={item.disponivel}
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      <Navbar />
    </div>
  );
}