
import Header from '../../components/Header/index.jsx';
import BannerHome from '../../components/BannerHome/index.jsx';
import './index.css'
import ColetoresHome from '../../components/ColetoresHome/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import ButtonMenuHome from '../../components/ButtonMenuHome/index.jsx';

export default function Home() {
  const botao = [
        {'icon': 'rastreabilidade',  'desc': 'Acompanhe o destino dos resíduos.', 'route': '/Rastreabilidade'}, 
        {'icon': 'Qr code',  'desc': 'Digitalize a seletividade do seu lixo.', 'route': '/Qrcode'}, 
        {'icon': 'treinamento',  'desc': 'Acesse cursos e materiais educativos ', 'route': '/Treinamento'}, 
        {'icon': 'calendario',  'desc': 'Veja coletas, eventos e prazos.', 'route': '/calendario'}, 
        {'icon': 'triagem',  'desc': 'Classifique os resíduos corretamente.', 'route': '/Triagem'}, 
        {'icon': 'armazenamento',  'desc': 'Gerencie o armazenamento de reziduos.', 'route': '/armazenamento'}
    ];
    const coletor =
     [{'id': 1,
    'nome': 'Alberto',
    'avatar': 'coletor',
    'cidade': 'Recife',
    'telefone': '(81) 9786 8347',
    'pesoColetado': '48kg',
    'entregasRealizadas': 12,
    'disponivel': true},
     {'id': 2,
    'nome': 'Julia',
    'avatar': 'coletora',
    'cidade': 'Piedade',
    'telefone': '(81) 1330 7751',
    'pesoColetado': '14kg',
    'entregasRealizadas': 25,
    'disponivel': true}];
  return (
     <>
      {/* Header (Cabeçalho) */}
      <Header
      logo="/assets/icons/logo_header.svg"
      title="EcoHealth"
      />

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
                      key={index}
                      icon={botao.icon}
                      desc={botao.desc}
                      route={botao.route}
                    />
                ))}
            </div>
        </section>
        {/* coletores disponiveis */}
        <section className="coletores">
            <h2> Coletores disponíveis</h2>
            <div className="grid">
                {coletor.map((coletor, index) => (
                    <ColetoresHome
                     key={index}
                     id ={coletor.id}
                     nome ={coletor.nome}
                     avatar ={coletor.avatar}
                     cidade ={coletor.cidade}
                     telefone ={coletor.telefone}
                     pesoColetado ={coletor.pesoColetado}
                     entregasRealizadas ={coletor.entregasRealizadas}
                     disponivel ={coletor.disponivel}
                    />
                ))}
            </div>
        </section>
      </main>

      {/* Nav (Navegação/Menu) */}
      <Navbar />
    </>
  );
}