import './index.css';

export default function ColetoresHome({
  id,
  nome,
  avatar,
  cidade,
  telefone,
  pesoColetado,
  entregasRealizadas,
  disponivel,
  onVerMais,
  onSelecionar,
}) {
  const handleVerMais = (e) => {
    e.stopPropagation();
    if (onVerMais) onVerMais(id);
  };

  const handleSelecionar = (e) => {
    e.stopPropagation();
    if (onSelecionar) onSelecionar(id);
  };

  return (
    <article className="coletor-card">
      {/* Topo: Avatar + Nome/Cidade + Badge de Status */}
      <header className="coletor-card-header">
        <div className="coletor-perfil">
          <img
            src={`/assets/icons/${avatar}.svg`}
            alt={`Foto de ${nome}`}
            className="coletor-avatar"
          />

          <div className="coletor-identidade">
            <h3 className="coletor-nome">{nome}</h3>
            <span className="coletor-cidade">{cidade}</span>
            <span className="coletor-telefone">{telefone}</span>
          </div>
        </div>

        <span
          className={`coletor-status-badge ${
            disponivel ? 'status--disponivel' : 'status--indisponivel'
          }`}
        >
          {disponivel ? 'Disponível' : 'Indisponível'}
        </span>
      </header>

      {/* Meio: Estatísticas */}
      <div className="coletor-stats-wrapper">
        <span className="coletor-stats-titulo">Estatísticas</span>

        <div className="coletor-stats-grid">
          <div className="stat-box">
            <img src="/assets/icons/lixo_home.svg" alt="Peso coletado" />
            <div className="stat-info">
              <strong>{pesoColetado}</strong>
              <small>Coletados</small>
            </div>
          </div>

          <div className="stat-box">
            <img src="/assets/icons/mtr_banner.svg" alt="Entregas realizadas" />
            <div className="stat-info">
              <strong>{entregasRealizadas}</strong>
              <small>Entregas</small>
            </div>
          </div>
        </div>
      </div>

      {/* Rodapé: Ações */}
      <footer className="coletor-card-acoes">
        <button
          type="button"
          className="btn-coletor btn-coletor--secundario"
          onClick={handleVerMais}
        >
          Ver mais
        </button>

        <button
          type="button"
          className="btn-coletor btn-coletor--primario"
          onClick={handleSelecionar}
          disabled={!disponivel}
        >
          Selecionar
        </button>
      </footer>
    </article>
  );
}