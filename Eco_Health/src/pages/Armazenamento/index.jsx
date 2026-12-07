import { useState } from 'react';
import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

const DADOS_ARMAZENAMENTO = {
  capacidadeUtilizada: 15,
  imagemEstoque: '/assets/icons/LixoArmazenado.svg',
  materiais: [
    {
      id: 'reciclavel',
      nome: 'Reciclável',
      peso: '520kg',
      icone: '/assets/icons/ColetoresHeader.svg',
    },
    {
      id: 'perfurocortante',
      nome: 'Pérfurocortante',
      peso: '47kg',
      icone: '/assets/icons/Perfurocortante.svg',
    },
    {
      id: 'plastico',
      nome: 'Plástico',
      peso: '735kg',
      icone: '/assets/icons/ResidoColetado.svg',
    },
  ],
  proximaColeta: {
    data: '08/11/2026',
    hora: '10:30',
    icone: '/assets/icons/Calendario.svg',
  },
  localizacao: {
    unidade: 'Hospital central',
    icone: '/assets/icons/Localizacao.svg',
  },
  mapaRota: '/assets/icons/MapaRastreabilidade.svg',
};

export default function Armazenamento() {
  const [coletaSolicitada, setColetaSolicitada] = useState(false);

  const handleSolicitarColeta = () => {
    setColetaSolicitada(true);
    alert('Solicitação de coleta enviada com sucesso!');
  };

  return (
    <div className="armazenamento-page">
      <Header logo="/assets/icons/lixo_home.svg" title="Armazenamento" />

      <main className="armazenamento-content">
        {/* Bloco Superior: Capacidade Utilizada + Foto e Materiais */}
        <section className="topo-grid">
          <div className="capacidade-card">
            <h2 className="capacidade-titulo">Capacidade utilizada</h2>
            <strong className="capacidade-porcentagem">
              {DADOS_ARMAZENAMENTO.capacidadeUtilizada}%
            </strong>

            <div className="barra-vertical-trilho" aria-hidden="true">
              <div
                className="barra-vertical-fill"
                style={{ height: `${DADOS_ARMAZENAMENTO.capacidadeUtilizada}%` }}
              />
            </div>
          </div>

          <div className="coluna-estoque">
            <div className="estoque-preview-box">
              <img
                src={DADOS_ARMAZENAMENTO.imagemEstoque}
                alt="Situação do estoque de resíduos em tempo real"
                className="estoque-foto"
              />
            </div>

            <div className="materiais-card">
              <h2 className="materiais-titulo">Materiais armazenados</h2>

              <ul className="materiais-lista">
                {DADOS_ARMAZENAMENTO.materiais.map((item) => (
                  <li key={item.id} className="material-linha">
                    <div className="material-esq">
                      <img
                        src={item.icone}
                        alt={item.nome}
                        className="material-icone"
                      />
                      <span className="material-nome">{item.nome}</span>
                    </div>
                    <strong className="material-peso">{item.peso}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Faixa Informativa: Próxima Coleta + Localização */}
        <section className="info-cards-grid" aria-label="Informações da coleta">
          <div className="info-pill">
            <img
              src={DADOS_ARMAZENAMENTO.proximaColeta.icone}
              alt="Próxima coleta"
              className="info-icone"
            />
            <div className="info-texto">
              <span className="info-rotulo">Próxima coleta</span>
              <strong className="info-destaque">
                {DADOS_ARMAZENAMENTO.proximaColeta.data}
              </strong>
              <span className="info-hora">
                {DADOS_ARMAZENAMENTO.proximaColeta.hora}
              </span>
            </div>
          </div>

          <div className="info-pill">
            <img
              src={DADOS_ARMAZENAMENTO.localizacao.icone}
              alt="Localização"
              className="info-icone"
            />
            <div className="info-texto">
              <span className="info-rotulo">Localização</span>
              <strong className="info-unidade">
                {DADOS_ARMAZENAMENTO.localizacao.unidade}
              </strong>
            </div>
          </div>
        </section>

        {/* Botão Solicitar Coleta */}
        <div className="acao-wrapper">
          <button
            type="button"
            className="btn-solicitar"
            onClick={handleSolicitarColeta}
          >
            {coletaSolicitada ? 'Coleta solicitada' : 'Solicitar coleta'}
          </button>
        </div>

        {/* Mapa de Rota */}
        <section className="mapa-box" aria-label="Rota de coleta no mapa">
          <img
            src={DADOS_ARMAZENAMENTO.mapaRota}
            alt="Mapa com rota de coleta até o hospital e laboratório"
            className="mapa-imagem"
          />
        </section>
      </main>

      <Navbar />
    </div>
  );
}