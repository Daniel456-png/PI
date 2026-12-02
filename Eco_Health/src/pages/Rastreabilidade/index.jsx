import Header from '../../components/Header/index.jsx';
import './index.css';
import Navbar from '../../components/NavBar/index.jsx';

const cargaTransportada = [
  { peso: '8 kg', icone: '/assets/icons/armazenamento.svg', descricao: 'Resíduo armazenado' },
  { peso: '17 kg', icone: null, descricao: 'Material reciclável' },
  { peso: '700 g', icone: '/assets/icons/mtr_banner.svg', descricao: 'Documento de transporte' },
];

export default function Rastreabilidade() {
  return (
    <>
      <Header
        logo="/assets/icons/rastreabilidadeheader.svg"
        title="Rastreabilidade"
      />

      <main className="rastreabilidade-page">
        <div className="rastreabilidade-container">
          <img
            className="rastreabilidade-mapa"
            src="/assets/icons/MapaRastreabilidade.svg"
            alt="Mapa do trajeto dos resíduos entre o laboratório, o hospital e a fábrica de molde"
          />

          <section className="rastreabilidade-destino" aria-labelledby="destino-atual">
            <img
              className="destino-icone"
              src="/assets/icons/entrega.svg"
              alt=""
              aria-hidden="true"
            />
            <div className="destino-dados">
              <span id="destino-atual" className="destino-legenda">Destino atual</span>
              <h2>Fábrica de Molde</h2>
            </div>
            <span className="destino-status">
              <span aria-hidden="true" />
              Em rota
            </span>
          </section>

          <section className="rastreabilidade-metricas" aria-label="Informações da rota">
            <div className="metrica">
              <span className="metrica-icone metrica-localizacao" aria-hidden="true">●</span>
              <div>
                <h3>Distância</h3>
                <p>8 km</p>
              </div>
            </div>
            <div className="metrica">
              <span className="metrica-icone metrica-tempo" aria-hidden="true">◷</span>
              <div>
                <h3>Tempo</h3>
                <p>12 min</p>
              </div>
            </div>
          </section>

          <section className="rastreabilidade-carga" aria-labelledby="carga-titulo">
            <h2 id="carga-titulo">Carga transportada</h2>
            <ul className="carga-lista">
              {cargaTransportada.map((item) => (
                <li className="carga-item" key={item.descricao}>
                  <span>{item.peso}</span>
                  {item.icone ? (
                    <img src={item.icone} alt="" aria-hidden="true" />
                  ) : (
                    <span className="carga-reciclavel" aria-hidden="true">♻</span>
                  )}
                  <span className="sr-only">{item.descricao}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rastreabilidade-progresso" aria-labelledby="progresso-titulo">
            <h2 id="progresso-titulo">Progresso da coleta</h2>
            <div className="progresso-linha">
              <div
                className="progresso-trilho"
                role="progressbar"
                aria-label="Progresso da coleta"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow="65"
              >
                <span />
              </div>
              <strong>65%</strong>
            </div>
          </section>
        </div>
      </main>

      <Navbar />
    </>
  );
}
