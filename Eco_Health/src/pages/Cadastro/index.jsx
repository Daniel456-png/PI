import './index.css'
import { useNavigate } from 'react-router-dom'
import CadastrarPage from '/assets/CadastrarPage.svg'

export default function Cadastro() {
  const navigate = useNavigate()

  return (
    <div className="Cadastro" style={{ backgroundImage: `url(${CadastrarPage})` }}>

      <div className="Começo">
        <p>Crie sua conta para continuar</p>
      </div>
            <div className="Nome">
        <input
          type="text"
          placeholder="Digite seu nome"
          required
        />
      </div>

      <div className="Email">
        <input
          type="email"
          placeholder="Digite seu e-mail"
          required
        />
      </div>

      <div className="Senha">
        <input
          type="password"
          placeholder="Digite sua senha"
          required
        />
      </div>

      <button
        className="Cadastrar"
        onClick={() => navigate("/home")}
      >
        Cadastrar
      </button>

      <button
        className="Voltar"
        onClick={() => navigate("/login")} >Voltar para login</button>

    </div>
  )
}
