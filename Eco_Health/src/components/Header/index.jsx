import './index.css';
export default function Header(){
    return(
        <header>
            <div id="applogo">
                <img src="/logo_Eco_Health.png" alt="logo" />
                <p>Bem vindo ao EcoHealth, Gestão Inteligente de Resíduos</p>
                <button className="logout">Logout</button>
            </div>
        </header>
    )
}