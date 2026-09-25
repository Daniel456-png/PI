
import Header from '../../components/Header/index.jsx';
import MenuHome from '../../components/MenuHome/index.jsx';
import BannerHome from '../../components/BannerHome/index.jsx';
import './index.css'
import ColetoresHome from '../../components/ColetoresHome/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';

export default function Home() {
  return (
     <>
      {/* Header (Cabeçalho) */}
      <Header />

      {/* Banner (Destaque principal) */}
      <BannerHome />

      {/* Container para as duas Sections */}
      <main className="content-container">
        {/* principais funções */}
        <MenuHome />
        {/* coletores disponiveis */}
        <ColetoresHome />
      </main>

      {/* Nav (Navegação/Menu) */}
      <Navbar />
    </>
  );
}