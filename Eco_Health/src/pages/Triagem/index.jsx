import { useState } from 'react';
import Header from '../../components/Header/index.jsx';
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
    icone: '/assets/icons/LixoTriagem.svg',
  },
  {
    id: 'reciclavel',
    nome: 'Recíclavel',
    icone: '/assets/icons/ReciclavelTriagem.svg',
  },
  {
    id: 'infectante',
    nome: 'Infectante',
    icone: '/assets/icons/InfectanteTriagem.svg',
  },
  {
    id: 'perfurocortante',
    nome: 'Perforucortante',
    // Substitua pelo nome exato do SVG de perfurocortante quando estiver na pasta /assets/icons/
    icone: '/assets/icons/Perfurocortante.svg',
  },
  {
    id: 'quimico',
    nome: 'Quimico',
    icone: '/assets/icons/QuimicoTriagem.svg',
  },
  {
    id: 'radioativo',
    nome: 'Radioativo',
    icone: '/assets/icons/RadiativoTriagem.svg',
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
    <div className="triagem-page">
      <Header logo="/assets/icons/lixo_home.svg" title="Triagem" />

      <main className="triagem-content">
        {/* Banner Boas-vindas */}
        <section className="triagem-banner-topo">
          <h1>Bem-vindo e preencha</h1>
          <img
            src="/assets/icons/ReciclagemBanner.svg"
            alt="Reciclagem"
            className="triagem-banner-icone"
          />
        </section>

        {/* Unidade de Saúde */}
        <section className="triagem-campo-box">
          <div className="triagem-campo-topo">
            <img
              src="/assets/icons/UnidadeDeSaude.svg"
              alt="Unidade de saúde"
              className="triagem-campo-icone"
            />
            <label htmlFor="unidade-select" className="triagem-campo-label">
              Unidade de saúde
            </label>
          </div>

          <div className="triagem-select-wrap">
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
            <span className="triagem-chevron" aria-hidden="true">
              ⌄
            </span>
          </div>
        </section>

        {/* Setor */}
        <section className="triagem-campo-box">
          <div className="triagem-campo-topo">
            <img
              src="/assets/icons/Setor.svg"
              alt="Setor"
              className="triagem-campo-icone"
            />
            <label htmlFor="setor-select" className="triagem-campo-label">
              Setor
            </label>
          </div>

          <div className="triagem-select-wrap">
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
            <span className="triagem-chevron" aria-hidden="true">
              ⌄
            </span>
          </div>
        </section>

        {/* Tipos de Resíduos */}
        <section className="residuos-card" aria-label="Tipos de Resíduos">
          <div className="residuos-cabecalho">
            <h2>Tipos de Resíduos</h2>
          </div>

          <div className="residuos-grid">
            {TIPOS_RESIDUO.map((item) => {
              const ativo = residuoSelecionado === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setResiduoSelecionado(item.id)}
                  className={`residuo-btn ${ativo ? 'residuo-btn--ativo' : ''}`}
                >
                  <img
                    src={item.icone}
                    alt={item.nome}
                    className="residuo-img"
                  />
                  <span className="residuo-nome">{item.nome}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Pill Status / Usuário Kleber */}
        <section className="kleber-status-pill" aria-label="Status do coletor">
          <img
            src="/assets/icons/coletor.svg"
            alt="Kleber"
            className="kleber-avatar"
          />

          <div className="kleber-info">
            <span className="kleber-status">selecionado</span>
            <strong className="kleber-nome">Kleber</strong>
          </div>

          <img
            src="/assets/icons/LixoTriagem.svg"
            alt="Resíduo"
            className="kleber-lixeira-img"
          />
        </section>

        {/* Ações Inferiores */}
        <footer className="triagem-acoes">
          <button
            type="button"
            className="btn-triagem btn-cancelar"
            onClick={handleCancelar}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="btn-triagem btn-iniciar"
            onClick={handleIniciarTriagem}
          >
            Iniciar Triagem
          </button>
        </footer>
      </main>
    </div>
  );
}