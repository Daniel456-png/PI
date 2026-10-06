import './index.css';

export default function ColetoresHome({id, nome, avatar, cidade, telefone, pesoColetado, entregasRealizadas, disponivel}){
    return(
        <div className="coletor-card">
            <div className="column">
                <div className="column-row">
                    <img src={`/assets/icons/${avatar}.svg`} alt="icon" />
                    <p>
                        <span>{nome}</span><br />
                        {cidade}
                    </p>
                </div>
                <p>{telefone}</p>
            </div>
            <div className="column">
                <h3>Estatisticas</h3>
                <div className="column-row">
                    <div className="estatisticas">
                        <img src="/assets/icons/lixo_home.svg" alt="Peso" />
                        <p>{pesoColetado}</p>
                    </div>
                    <div className="estatisticas">
                        <img src="/assets/icons/mtr_banner.svg" alt="Entregas" />
                        <p>{entregasRealizadas}</p>
                    </div>
                </div>
            </div>
            <div className="column">
                {disponivel ?
                    <p className="disponivel">Disponível</p> :
                    <p className="indisponivel">Indisponível</p>
                }
                <button className="btn-coletor">Ver mais</button>
                <button className="btn-coletor">Selecionar</button>
            </div>
        </div>
    )
}