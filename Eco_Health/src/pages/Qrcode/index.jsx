import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

export default function QrCode() {
  return (
    <div className="qrcode-page">
      <Header
        logo="/assets/icons/Qr code.svg"
        title="Qrcode"
      />

      <main className="qrcode-content">
        {/* Card Superior */}
        <section className="qrcode-banner">
          <img
            src="/assets/icons/QrcodeBanner.svg"
            alt="Ícone de leitura de QR Code"
            className="qrcode-banner-icon"
          />
          <p className="qrcode-banner-text">
            Apontar a câmera para o QR Code no resíduo
          </p>
        </section>

        {/* Área do Scanner / Câmera */}
        <section className="qrcode-scanner">
          <img
            src="/assets/icons/QrcodeScaner.svg"
            alt="Área de leitura do QR Code"
            className="qrcode-scanner-img"
          />
        </section>

        {/* Aviso Inferior */}
        <div className="qrcode-tip">
          <span>Mantenha o QR Code bem visível</span>
        </div>
      </main>

      <Navbar />
    </div>
  );
}