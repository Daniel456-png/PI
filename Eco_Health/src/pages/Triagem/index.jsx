import { useState } from 'react';
import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

const UNIDADES_SAUDE = [
  'Hospital de Fraturas',
  'UPA Central',
  'Hospital Municipal',
];

const SETORES = [
  'Centro Cirúrgico',
  'Pronto Socorro',
  'Laboratório de Análises',
  'Enfermaria Geral',
];

const TIPOS_RESIDUO = [
  {
    id: 'comum',
    nome: 'Comum',
    icone: '🗑️',
  },
  {
    id: 'reciclavel',
    nome: 'Recíclavel',
    icone: '🧍🏾‍♂️',
  },
  {
    id: 'infectante',
    nome: 'Infectante',
    icone: '🦠',
  },
  {
    id: 'perfurocortante',
    nome: 'Perforucortante',
    icone: '💉',
  },
  {
    id: 'quimico',
    nome: 'Quimico',
    icone: '🧪',
  },
  {
    id: 'radioativo',
    nome: 'Radioativo',
    icone: '☢️',
  },
];

export default function Triagem() {
  const [unidade, setUnidade] = useState('');
  const [setor, setSetor] = useState('');
  const [residuoSelecionado, setResiduoSelecionado] = useState('reciclavel');

  const handleCancelar = () => {
    setUnidade('');
    setSetor('');
    setResiduoSelecionado('');
  };

  const handleIniciarTriagem = () => {
    const residuo = TIPOS_RESIDUO.find((item) => item.id === residuoSelecionado);

    if (!unidade || !setor || !residuo) {
      alert('Preencha a unidade, o setor e selecione um tipo de resíduo.');
      return;
    }

    alert(
      `Triagem iniciada!\nUnidade: ${unidade}\nSetor: ${setor}\nResíduo: ${residuo.nome}`
    );
  };

  return (
    <div className="triagem-tela">
          <Header
            logo="/assets/icons/lixo_home.svg"
            title="Triagem"
            />

      <main className="triagem-conteudo">
        {/* Topo: Bem-vindo e preencha + símbolo de reciclagem */}
        <section className="triagem-topo">
          <h1 className="triagem-boas-vindas">Bem-vindo e preencha</h1>
          <span className="triagem-simbolo-reciclagem" aria-hidden="true">
            ♻️
          </span>
        </section>

        {/* Unidade de saúde */}
        <section className="triagem-campo-card">
          <div className="triagem-campo-cabecalho">
            <span className="triagem-icone-saude" aria-hidden="true">
              💙
            </span>
            <label htmlFor="unidade-select" className="triagem-campo-titulo">
              Unidade de saúde
            </label>
          </div>

          <div className="triagem-select-box">
            <select
              id="unidade-select"
              className="triagem-select"
              value={unidade}
              onChange={(e) => setUnidade(e.target.value)}
            >
              <option value="">Selicione a unidade</option>
              {UNIDADES_SAUDE.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <span className="triagem-seta" aria-hidden="true">
              ⌄
            </span>
          </div>
        </section>

        {/* Setor */}
        <section className="triagem-campo-card">
          <div className="triagem-campo-cabecalho">
            <span className="triagem-icone-pin" aria-hidden="true">
              📍
            </span>
            <label htmlFor="setor-select" className="triagem-campo-titulo">
              Setor
            </label>
          </div>

          <div className="triagem-select-box">
            <select
              id="setor-select"
              className="triagem-select"
              value={setor}
              onChange={(e) => setSetor(e.target.value)}
            >
              <option value="">Selicione a unidade</option>
              {SETORES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <span className="triagem-seta" aria-hidden="true">
              ⌄
            </span>
          </div>
        </section>

        {/* Tipos de Resíduos */}
        <section className="residuos-painel">
          <div className="residuos-faixa-titulo">
            <h2>Tipos de Resíduos</h2>
          </div>

          <div className="residuos-grade">
            {TIPOS_RESIDUO.map((item) => {
              const selecionado = residuoSelecionado === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setResiduoSelecionado(item.id)}
                  className={`residuo-item ${selecionado ? 'residuo-item--ativo' : ''}`}
                >
                  <span className="residuo-item-icone" aria-hidden="true">
                    {item.icone}
                  </span>
                  <span className="residuo-item-nome">{item.nome}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Pill de Status / Usuário Kleber */}
        <section className="status-usuario-pill" aria-label="Status da seleção">
          <div className="status-usuario-avatar-bloco">
            <div className="status-usuario-avatar" aria-hidden="true">
              🧑🏾‍🦱
            </div>
            <span className="status-usuario-nome">Kleber</span>
          </div>

          <span className="status-usuario-texto">selecionado</span>

          <span className="status-usuario-lixeira" aria-hidden="true">
            🗑️
          </span>
        </section>

        {/* Botões Cancelar e Iniciar Tragem */}
        <footer className="triagem-rodape-botoes">
          <button
            type="button"
            className="btn-acao btn-acao--cancelar"
            onClick={handleCancelar}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="btn-acao btn-acao--iniciar"
            onClick={handleIniciarTriagem}
          >
            Iniciar Tragem
          </button>
        </footer>
      </main>
    </div>
  );
}
