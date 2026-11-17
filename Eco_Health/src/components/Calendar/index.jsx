import { useState } from 'react';
import './index.css';

const CalendarioColeta = () => {
  // Estado para controlar o dia selecionado pelo usuário
  const [diaSelecionado, setDiaSelecionado] = useState(null);

  // Dias da semana conforme o topo da imagem
  const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

  // Dias do mês (01 a 31) e os dias destacados em verde (coletas)
  const diasDoMes = Array.from({ length: 31 }, (_, i) => i + 1);
  const diasDeColeta = [3, 10, 17];
  const diaHoje = 10; // Exemplo de dia atual

  const formatarNumero = (num) => (num < 10 ? `0${num}` : num);

  return (
    <div className="app-wrapper">
      <div className="calendario-container">
        
        {/* Cabeçalho Superior (Fundo Claro) */}
        <header className="calendario-header">
          <h1 className="titulo-principal">Proxima coleta</h1>
          
          <div className="navegacao-mes">
            <button className="btn-seta" aria-label="Mês anterior">←</button>
            <button className="btn-seta" aria-label="Próximo mês">→</button>
          </div>

          <hr className="divisor" />

          <div className="dias-semana-grid">
            {diasSemana.map((dia) => (
              <span key={dia} className="dia-semana-label">
                {dia}
              </span>
            ))}
          </div>

          <hr className="divisor" />
        </header>

        {/* Corpo Principal (Fundo Azul Escuro) */}
        <main className="calendario-body">
          <div className="dias-grid">
            {diasDoMes.map((dia) => {
              const isColeta = diasDeColeta.includes(dia);
              const isSelecionado = diaSelecionado === dia;
              const isHoje = dia === diaHoje;

              return (
                <button
                  key={dia}
                  onClick={() => setDiaSelecionado(dia)}
                  className={`dia-card 
                    ${isColeta ? 'dia-coleta' : ''} 
                    ${isSelecionado ? 'dia-selecionado' : ''}
                    ${isHoje ? 'dia-hoje' : ''}
                  `}
                >
                  {formatarNumero(dia)}
                </button>
              );
            })}

            {/* Legenda posicionada ao lado do dia 31, como no layout */}
            <div className="legenda-area">
              <div className="legenda-linha">
                <span>Hoje</span>
                <span>Coleta</span>
                <span>Outro MÊS</span>
              </div>
              <div className="legenda-linha-inferior">
                <span>Dia selecionado</span>
              </div>
            </div>
          </div>

          {/* Seção de Detalhes das Coletas */}
          <section className="secao-coletas">
            <div className="secao-coletas-titulo">
              <span className="icone-calendario">📅</span>
              <h2>Coletas</h2>
            </div>

            {/* Cards Lado a Lado */}
            <div className="cards-superiores">
              {/* Card 1: Coleta realizada */}
              <div className="card-coleta card-branco">
                <div className="card-data texto-verde">
                  <span>Terça-feira</span>
                  <strong>03</strong>
                  <span>Julho</span>
                </div>
                <div className="card-info">
                  <span className="status-titulo texto-verde">Coleta realizada</span>
                  <div className="card-rodape">
                    <span className="icone-caminhao">🚛</span>
                    <span className="logo-texto texto-verde-escuro">Unimed 🌲</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Próxima coleta */}
              <div className="card-coleta card-verde-claro">
                <div className="card-info-proxima">
                  <span className="status-titulo texto-verde">Proxima coleta</span>
                  <div className="data-proxima texto-azul-ciano">
                    <span>Terça-feira</span>
                    <div>
                      <strong>10</strong> <span>Julho</span>
                    </div>
                  </div>
                  <div className="caminhao-direita">
                    <span className="icone-caminhao">🚛</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Inferior Largo: Coleta agendada */}
            <div className="card-coleta card-branco card-largo">
              <div className="card-data texto-verde">
                <span>Terça-feira</span>
                <strong>17</strong>
                <span>Julho</span>
              </div>

              <div className="card-centro">
                <span className="status-titulo texto-verde">Coleta agendada</span>
                <span className="icone-caminhao-grande">🚛</span>
              </div>

              <div className="card-logo-direita">
                <span className="logo-lab">🧪 labcenter</span>
                <small>Laboratório de Análises Clínicas</small>
              </div>
            </div>

          </section>
        </main>
      </div>
    </div>
  );
};

export default CalendarioColeta;