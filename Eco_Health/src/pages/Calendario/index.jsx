import Header from '../../components/Header/index.jsx';
import BannerCalendar from '../../components/BannerCalendar/index.jsx';
import Calendar from '../../components/Calendar/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

export default function Calendario() {
  const coletas = [
    {
      id: 1,
      tipo: 'realizada',
      titulo: 'Coleta realizada',
      diaSemana: 'Terça-feira',
      diaNumero: '03',
      mes: 'Julho',
      empresa: 'Unimed',
      iconeEmpresa: '🌲',
      caminhao: '🚛',
    },
    {
      id: 2,
      tipo: 'proxima',
      titulo: 'Proxima coleta',
      diaSemana: 'Terça-feira',
      diaNumero: '10',
      mes: 'Julho',
      empresa: '',
      iconeEmpresa: '',
      caminhao: '🚛',
    },
    {
      id: 3,
      tipo: 'agendada',
      titulo: 'Coleta agendada',
      diaSemana: 'Terça-feira',
      diaNumero: '17',
      mes: 'Julho',
      empresa: 'labcenter',
      subtituloEmpresa: 'Laboratório de Análises Clínicas',
      iconeEmpresa: '🧪',
      caminhao: '🚛',
    },
  ];

  const realizada = coletas.find((item) => item.tipo === 'realizada');
  const proxima = coletas.find((item) => item.tipo === 'proxima');
  const agendada = coletas.find((item) => item.tipo === 'agendada');

  return (
    <div className="calendario-page">
          <Header
           logo="/assets/icons/calendario.svg"
           title="Calendario"
           />
      <BannerCalendar />
      <Calendar />

      <section className="coletas-section" aria-label="Resumo de coletas">
        <div className="coletas-header">
          <span className="coletas-icone" aria-hidden="true">
            🗓️
          </span>
          <h2 className="coletas-titulo">Coletas</h2>
        </div>

        <div className="coletas-grid-topo">
          {/* Card 1: Coleta realizada */}
          {realizada && (
            <article className="coleta-card coleta-card--branco">
              <div className="coleta-data coleta-data--verde">
                <span>{realizada.diaSemana}</span>
                <strong>{realizada.diaNumero}</strong>
                <span>{realizada.mes}</span>
              </div>

              <div className="coleta-conteudo-direita">
                <h3 className="coleta-status coleta-status--verde">
                  {realizada.titulo}
                </h3>
                <div className="coleta-rodape-empresa">
                  <span className="coleta-caminhao" aria-hidden="true">
                    {realizada.caminhao}
                  </span>
                  <span className="coleta-empresa-unimed">
                    {realizada.empresa}{' '}
                    <span aria-hidden="true">{realizada.iconeEmpresa}</span>
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* Card 2: Próxima coleta */}
          {proxima && (
            <article className="coleta-card coleta-card--menta">
              <h3 className="coleta-status coleta-status--verde">
                {proxima.titulo}
              </h3>

              <div className="coleta-proxima-corpo">
                <div className="coleta-data coleta-data--azul">
                  <span>{proxima.diaSemana}</span>
                  <div>
                    <strong>{proxima.diaNumero}</strong> <span>{proxima.mes}</span>
                  </div>
                </div>

                <span className="coleta-caminhao" aria-hidden="true">
                  {proxima.caminhao}
                </span>
              </div>
            </article>
          )}
        </div>

        {/* Card 3: Coleta agendada */}
        {agendada && (
          <article className="coleta-card coleta-card--branco coleta-card--agendada">
            <div className="coleta-data coleta-data--verde">
              <span>{agendada.diaSemana}</span>
              <strong>{agendada.diaNumero}</strong>
              <span>{agendada.mes}</span>
            </div>

            <div className="coleta-agendada-centro">
              <h3 className="coleta-status coleta-status--verde">
                {agendada.titulo}
              </h3>
              <span className="coleta-caminhao coleta-caminhao--lg" aria-hidden="true">
                {agendada.caminhao}
              </span>
            </div>

            <div className="coleta-lab-box">
              <div className="coleta-lab-marca">
                <span aria-hidden="true">{agendada.iconeEmpresa}</span>
                <strong>{agendada.empresa}</strong>
              </div>
              <small>{agendada.subtituloEmpresa}</small>
            </div>
          </article>
        )}
      </section>

      <Navbar />
    </div>
  );
}