import './index.css';

export default function BannerHome(){
    return(
        <section className="main-banner">
            <img src="/assets/icons/lixo_home.svg" alt="Descrição detalhada da imagem" width="50"/>
            <p>48kg coletados</p>
                <img src="/assets/icons/MTR_Banner.svg" alt="Descrição detalhada da imagem" width="50"/>
            <p>5MTR emitidos</p>
                <img src="/assets/icons/Coletores_Banner.svg" alt="Descrição detalhada da imagem" width="50"/>
            <p>12 coletores</p>
        </section>
    )
}