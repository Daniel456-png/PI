import './index.css'
import { useNavigate } from 'react-router-dom'
import LoginPage from '/assets/LoginPage.svg'

  export default function Login() {
    const navigate = useNavigate()
    return(
    <div className="Login" style={{ backgroundImage: `url(${LoginPage})` }}>

        <div className="Começo">
        <p>Faça login para continuar</p>
        </div>

        <div className="Email">
      <input
       type="email"
       placeholder="Digite seu e-mail" required/>       
        </div>
        
        <div className= "Senha"> 
       <input
       type="password"
       placeholder="Digite sua senha" required/>  
        </div>        
        <button className="Entrar" onClick={()=>{navigate("/home")}}> Entrar </button>
        <button className="Cadastrar" onClick={()=>{navigate("/cadastro")}}> Cadastre-se </button>

    </div>
 );
}