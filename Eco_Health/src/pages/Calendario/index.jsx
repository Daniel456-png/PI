import { useState } from 'react';
import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
const DIAS_MES = Array.from({ length: 31 }, (_, i) =>
  String(i + 1).padStart(2, '0')
);
const DIAS_DESTAQUE = new Set(['03', '10', '17']);

const COLETAS = {
  realizada: {
    tipo: 'realizada',
    titulo: 'Coleta realizada',
    diaSemana: 'Terça-feira',
    diaNumero: '03',
    mes: 'Julho',
    empresa: 'Unimed',
    logoEmpresa: '/assets/icons/Unimed.svg',
  },
  proxima: {
    tipo: 'proxima',
    titulo: 'Próxima coleta',
    diaSemana: 'Terça-feira',
    diaNumero: '10',
    mes: 'Julho',
  },
  agendada: {
    tipo: 'agendada',
    titulo: 'Coleta agendada',
    diaSemana: 'Terça-feira',
    diaNumero: '17',
    mes: 'Julho',
    empresa: 'labcenter',
    subtituloEmpresa: 'Laboratório de Análises Clínicas',
    logoEmpresa: '/assets/icons/Labcenter.svg',
  },
};

function CaminhaoColeta({ className = '' }) {
  return (
    <img
      src="/assets/icons/ColetoresHeader.svg"
      alt="Caminhão de coleta"
      className={`caminhao-img ${className}`}
    />
  );
}

export default function Calendario() {
  const [diaSelecionado, setDiaSelecionado] = useState('10');

  return (
    <div className="calendario-page">
      <Header logo="/assets/icons/Calendario.svg" title="Calendario" />

      <main className="calendario-content">
        {/* Banner superior */}
        <section className="banner-proxima-coleta" aria-label="Próxima coleta">
          <CaminhaoColeta className="banner-caminhao" />

          <div className="banner-info">
            <p className="banner-titulo">
              Proxima coleta
              <br />
              10 de julho <span className="banner-hora">8:00</span>
            </p>

            <div className="banner-selo-empresa">
              <img src="/assets/icons/Unimed.svg" alt="Unimed" />
            </div>
          </div>
        </section>

        {/* Card do Calendário */}
        <section className="calendario-card" aria-label="Calendário de julho">
          <div className="calendario-topo">
            <h2 className="calendario-subtitulo">Proxima coleta</h2>

            <div className="calendario-setas">
              <button
                type="button"
                className="seta-btn"
                aria-label="Mês anterior"
              >
                ←
              </button>
              <button
                type="button"
                className="seta-btn"
                aria-label="Próximo mês"
              >
                →
              </button>
            </div>
          </div>

          <div className="calendario-dias-semana">
            {DIAS_SEMANA.map((dia) => (
              <span key={dia}>{dia}</span>
            ))}
          </div>

          <div className="calendario-painel-dias">
            <div className="calendario-grade-dias">
              {DIAS_MES.map((dia) => {
                const isDestaque = DIAS_DESTAQUE.has(dia);
                const isSelecionado = diaSelecionado === dia;

                return (
                  <button
                    key={dia}
                    type="button"
                    onClick={() => setDiaSelecionado(dia)}
                    className={[
                      'dia-btn',
                      isDestaque ? 'dia-btn--destaque' : '',
                      isSelecionado ? 'dia-btn--selecionado' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {dia}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Seção Coletas */}
        <section className="coletas-bloco" aria-label="Resumo de coletas">
          <div className="coletas-cabecalho">
            <img src="/assets/icons/Calendario.svg" alt="" aria-hidden="true" />
            <h2>Coletas</h2>
          </div>

          <div className="coletas-linha-superior">
            {/* Coleta realizada */}
            <article className="coleta-box coleta-box--branco coleta-box--realizada">
              <div className="coleta-topo-inline">
                <div className="data-stack data-stack--verde">
                  <span className="data-semana">{COLETAS.realizada.diaSemana}</span>
                  <strong className="data-dia">{COLETAS.realizada.diaNumero}</strong>
                  <span className="data-mes">{COLETAS.realizada.mes}</span>
                </div>

                <div className="coleta-detalhe-direita">
                  <h3 className="coleta-rotulo">{COLETAS.realizada.titulo}</h3>
                  <div className="coleta-empresa-linha">
                    <CaminhaoColeta className="caminhao-mini" />
                    <img
                      src={COLETAS.realizada.logoEmpresa}
                      alt={COLETAS.realizada.empresa}
                      className="logo-unimed-inline"
                    />
                  </div>
                </div>
              </div>
            </article>

            {/* Próxima coleta */}
            <article className="coleta-box coleta-box--menta coleta-box--proxima">
              <h3 className="coleta-rotulo">{COLETAS.proxima.titulo}</h3>

              <div className="proxima-rodape">
                <div className="data-stack data-stack--ciano">
                  <span className="data-semana">{COLETAS.proxima.diaSemana}</span>
                  <div className="data-dia-mes">
                    <strong className="data-dia">{COLETAS.proxima.diaNumero}</strong>
                    <span className="data-mes">{COLETAS.proxima.mes}</span>
                  </div>
                </div>

                <CaminhaoColeta className="caminhao-mini" />
              </div>
            </article>
          </div>

          {/* Coleta agendada */}
          <article className="coleta-box coleta-box--branco coleta-box--agendada">
            <div className="agendada-grid">
              <div className="data-stack data-stack--verde">
                <span className="data-semana">{COLETAS.agendada.diaSemana}</span>
                <strong className="data-dia">{COLETAS.agendada.diaNumero}</strong>
                <span className="data-mes">{COLETAS.agendada.mes}</span>
              </div>

              <div className="agendada-centro">
                <h3 className="coleta-rotulo">{COLETAS.agendada.titulo}</h3>
                <CaminhaoColeta className="caminhao-agendada" />
              </div>

              <div className="agendada-lab">
                <img
                  src={COLETAS.agendada.logoEmpresa}
                  alt={COLETAS.agendada.empresa}
                  className="logo-labcenter"
                />
                <small>{COLETAS.agendada.subtituloEmpresa}</small>
              </div>
            </div>
          </article>
        </section>
      </main>

      <Navbar />
    </div>
  );
}