import './index.css'
import inicioBgPage from '/assets/inicioBgPage.svg'
import { useNavigate } from 'react-router-dom'

export default function Inicio() {
  const navigate = useNavigate()
  return (
    <div className="pagina" style={{ backgroundImage: `url(${inicioBgPage})` }}>
     <h2 className="subtitulo">Bem-Vindo ao</h2>
     <h3 className="nome-app">Nosso aplicativo</h3>

    <button className="Entrar" onClick={()=>{navigate("/login")}}> Fazer login </button>
    <button className="Criar-conta" onClick={()=>{navigate("/cadastro")}}> Criar Conta </button>
    </div>
  );
}