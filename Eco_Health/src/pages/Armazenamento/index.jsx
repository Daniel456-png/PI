
import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

export default function Armazenamento() {
  // Dados que podem vir de uma API ou estado futuramente
  const dadosArmazenamento = {
    capacidadeUtilizada: 15,
    unidadeSaude: 'Hospital de Fraturas',
    imagemAtual:
      'https://images.unsplash.com/photo-1532996161976-7903d298474c?auto=format&fit=crop&w=600&q=80',
    materiais: [
      { nome: 'Aço inox', peso: '500 kg', icone: '🏗️' },
      { nome: 'Plástico', peso: '40 kg', icone: '♻️' },
    ],
    totalArmazenado: '540,5 kg',
    limiteMaximo: 100,
    disponivel: 85,
    ultimaColeta: {
      data: '08/08/2026',
      hora: '10:20',
    },
    atualizacao: {
      hora: '14:30',
      referencia: 'Hoje',
    },
  };

  const handleSolicitarColeta = () => {
    alert('Solicitação de coleta iniciada!');
  };

  return (
    <>
      <Header
      logo="/assets/icons/lixo_home.svg"
      title="Armazenamento"
      />

      <main className="armazenamento-page">
        <div className="armazenamento-container">
          {/* Topo: Capacidade Utilizada (Esquerda) + Foto e Materiais (Direita) */}
          <section className="grid-superior">
            {/* Card Capacidade Utilizada */}
            <div className="card-branco card-capacidade">
              <span className="titulo-capacidade">Capacidade Utilizada</span>
              <strong className="porcentagem-capacidade">
                {dadosArmazenamento.capacidadeUtilizada}%
              </strong>

              <div className="barra-vertical-fundo" aria-hidden="true">
                <div
                  className="barra-vertical-preenchimento"
                  style={{ height: `${dadosArmazenamento.capacidadeUtilizada}%` }}
                />
              </div>

              <span className="unidade-saude">
                {dadosArmazenamento.unidadeSaude}
              </span>
            </div>

            {/* Coluna Direita: Armazenamento Atual + Materiais Armazenados */}
            <div className="coluna-direita">
              <div className="card-branco card-foto-atual">
                <h2 className="titulo-secao-card">Armazenamento Atual</h2>
                <img
                  src={dadosArmazenamento.imagemAtual}
                  alt="Armazenamento atual de resíduos"
                  className="foto-residuos"
                />
              </div>

              <div className="card-branco card-materiais">
                <div className="materiais-header">
                  <span className="icone-materiais" aria-hidden="true">
                    🧱
                  </span>
                  <h2 className="titulo-secao-card">Materiais Armazenados</h2>
                </div>

                <ul className="lista-materiais">
                  {dadosArmazenamento.materiais.map((item) => (
                    <li key={item.nome} className="item-material">
                      <span className="material-nome-grupo">
                        <span className="material-icone" aria-hidden="true">
                          {item.icone}
                        </span>
                        <span className="material-nome">{item.nome}</span>
                      </span>
                      <span className="material-peso">{item.peso}</span>
                    </li>
                  ))}
                </ul>

                <div className="total-armazenado">
                  <span>Total armazenado</span>
                  <strong>{dadosArmazenamento.totalArmazenado}</strong>
                </div>

                <div className="caixa-destaque" aria-hidden="true">
                  📦
                </div>
              </div>
            </div>
          </section>

          {/* Faixa Status: Nível Seguro | Limite Máximo */}
          <section className="banner-status-seguro">
            <div className="status-bloco-esquerda">
              <span className="icone-escudo" aria-hidden="true">
                🛡️
              </span>
              <div>
                <h3 className="status-titulo-verde">Nível Seguro</h3>
                <p className="status-descricao">
                  O armazenamento está dentro do limite seguro.
                </p>
              </div>
            </div>

            <div className="divisor-vertical" />

            <div className="status-bloco-direita">
              <span className="icone-grafico" aria-hidden="true">
                📊
              </span>
              <div className="limite-info">
                <span className="limite-label">Limite maximo</span>
                <strong className="limite-valor">
                  {dadosArmazenamento.limiteMaximo}%
                </strong>
                <span className="disponivel-texto">
                  Disponivel {dadosArmazenamento.disponivel}%
                </span>
              </div>
            </div>
          </section>

          {/* Faixa Informações: Última Coleta | Atualização */}
          <section className="card-branco banner-datas">
            <div className="data-bloco">
              <span className="icone-calendario-azul" aria-hidden="true">
                🗓️
              </span>
              <div className="data-conteudo">
                <span className="data-rotulo">Última Coleta</span>
                <strong className="data-principal">
                  {dadosArmazenamento.ultimaColeta.data}
                </strong>
                <span className="data-sub">{dadosArmazenamento.ultimaColeta.hora}</span>
              </div>
            </div>

            <div className="divisor-vertical divisor-suave" />

            <div className="data-bloco">
              <span className="icone-relogio-azul" aria-hidden="true">
                🕒
              </span>
              <div className="data-conteudo">
                <span className="data-rotulo">Atualização</span>
                <strong className="data-principal">
                  {dadosArmazenamento.atualizacao.hora}
                </strong>
                <span className="data-sub">
                  {dadosArmazenamento.atualizacao.referencia}
                </span>
              </div>
            </div>
          </section>

          {/* Botão Inferior: Solicitar Coleta */}
          <button
            type="button"
            className="btn-solicitar-coleta"
            onClick={handleSolicitarColeta}
          >
            <div className="btn-coleta-topo">
              <span className="icone-caminhao-coleta" aria-hidden="true">
                🚚
              </span>
              <span className="btn-coleta-texto">Solicitar Coleta</span>
              <span className="seta-direita" aria-hidden="true">
                ›
              </span>
            </div>
            <p className="btn-coleta-subtexto">
              Agende a coleta dos resíduos armazenados.
            </p>
          </button>
        </div>
      </main>

      <Navbar />
    </>
  );
}