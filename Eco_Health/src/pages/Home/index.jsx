
import Header from '../../components/Header/index.jsx';
import BannerHome from '../../components/BannerHome/index.jsx';
import './index.css'
import ColetoresHome from '../../components/ColetoresHome/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import ButtonMenuHome from '../../components/ButtonMenuHome/index.jsx';

export default function Home() {
  const botao = [
        {'icon': 'rastreabilidade',  'desc': 'Acompanhe o destino dos resíduos.'}, 
        {'icon': 'MTR',  'desc': 'Emita e consulte documentos de transporte.'}, 
        {'icon': 'Treinamento',  'desc': 'Acesse cursos e materiais educativos '}, 
        {'icon': 'calendario',  'desc': 'Veja coletas, eventos e prazos.'}, 
        {'icon': 'triagem',  'desc': 'Classifique os resíduos corretamente.'}, 
        {'icon': 'armazenamento',  'desc': 'Gerencie o armazenamento de reziduos.'}
    ];
  return (
     <>
      {/* Header (Cabeçalho) */}
      <Header />

      {/* Banner (Destaque principal) */}
      <BannerHome />

      {/* Container para as duas Sections */}
      <main className="content-container">
        {/* principais funções */}
        <section className="mainFuncts">
            <h2>Principais funçoẽs</h2>
            <div className="grid">
                {botao.map((botao, index) => (
                    <ButtonMenuHome
                      icon={botao.icon}
                      desc={botao.desc}
                    />
                ))}
            </div>
        </section>
        {/* coletores disponiveis */}
        <ColetoresHome />
      </main>

      {/* Nav (Navegação/Menu) */}
      <Navbar />
    </>
  );
}