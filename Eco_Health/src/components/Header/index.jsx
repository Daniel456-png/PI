import './index.css';
export default function Header({ logo, title }) {
    return(
        <header className="main-header">
            <img src={logo} alt="logo" width="65"/>
            <p>{title}</p>
      </header>
    )
}