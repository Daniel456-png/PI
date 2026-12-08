import './index.css';

const METRICAS_BANNER = [
  {
    id: 'coletados',
    icone: '/assets/icons/lixo_home.svg',
    alt: 'Resíduos coletados',
    valor: '48kg',
    descricao: 'coletados',
  },
  {
    id: 'mtr',
    icone: '/assets/icons/mtr_banner.svg',
    alt: 'MTR emitidos',
    valor: '5',
    descricao: 'MTR emitidos',
  },
  {
    id: 'coletores',
    icone: '/assets/icons/coletores_banner.svg',
    alt: 'Coletores ativos',
    valor: '12',
    descricao: 'coletores',
  },
];

export default function BannerHome() {
  return (
    <section className="main-banner" aria-label="Resumo geral de operações">
      {METRICAS_BANNER.map((item) => (
        <div key={item.id} className="banner-metrica-item">
          <div className="banner-icone-box">
            <img src={item.icone} alt={item.alt} />
          </div>

          <div className="banner-metrica-texto">
            <strong className="banner-metrica-valor">{item.valor}</strong>
            <span className="banner-metrica-desc">{item.descricao}</span>
          </div>
        </div>
      ))}
    </section>
  );
}