import './index.css';
export default function Header(){
    return(
        <header>
            <div id="applogo">
                <img src="/favicon.svg" alt="logo" />
                <p>Eco Health</p>
                <button className="logout">Logout</button>
            </div>
        </header>
    )
}