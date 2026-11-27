import Header from '../../components/Header/index.jsx';
import './index.css';
import Navbar from '../../components/NavBar/index.jsx';

export default function Home() {
  return (
    <>
        <Header
            logo="/assets/icons/rastreabilidadeheader.svg"
            title="Rastreabilidade"
            />
      <Navbar />
    </>
  );
}
