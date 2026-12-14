import { QrCode, ShieldCheck } from 'lucide-react';

export function PixCard() {
  return (
    <section className="pix-card">
      <div className="pix-title">
        <QrCode />
        <div>
          <h2>Pagamento via Pix</h2>
          <p>Área ilustrativa de pagamento</p>
        </div>
      </div>
      <div className="qr-placeholder" aria-label="Ilustração de QR Code"><div className="qr-pattern" /></div>
      <b className="pix-caption">QR Code demonstrativo</b>
      <p>Este projeto ainda não está conectado a um provedor de pagamento. Este QR Code é apenas ilustrativo e não recebe pagamentos.</p>
      <div className="security-note"><ShieldCheck size={18} /> Não informe dados bancários nesta demonstração.</div>
    </section>
  );
}
