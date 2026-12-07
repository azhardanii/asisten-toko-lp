import { Link } from 'react-router-dom';
import '../index.css';

export default function AffiliateGuide() {
  return (
    <div>
      <nav className="navbar" style={{ position: 'relative', background: '#fff', borderBottom: '1px solid #eee' }}>
        <div className="container navbar-inner">
          <Link to="/" className="nav-logo">
            <img src="/logo-asistentoko.webp" alt="AsistenToko Logo" style={{ height: '38px' }} />
            <span className="nav-logo-text"><span style={{ color: '#0F5132' }}>Asisten</span><span style={{ color: '#16A34A' }}>Toko</span></span>
          </Link>
          <div className="nav-actions">
            <Link to="/" className="btn-ghost" style={{ padding: '8px 16px', fontSize: '14px' }}>Kembali ke Beranda</Link>
          </div>
        </div>
      </nav>

      <div className="container" style={{ paddingTop: '60px', paddingBottom: '48px', maxWidth: '800px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 900, marginBottom: '10px', color: 'var(--bg-dark)' }}>
          Program Afiliasi AsistenToko
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '32px' }}>
          Hasilkan komisi 20% hingga 30% langsung ke rekening bank dengan merekomendasikan AsistenToko ke sesama pemilik toko.
        </p>

        <div style={{ lineHeight: '1.8', color: '#444', fontSize: '16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Langkah-Langkah */}
          <div style={{ padding: '24px', backgroundColor: '#F0FDF4', borderRadius: '16px', border: '1px solid #BBF7D0' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#166534', marginBottom: '16px' }}>
              Langkah-Langkah Menjadi Affiliator
            </h2>

            <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li>
                <strong>Masuk ke Aplikasi AsistenToko:</strong><br />
                Program afiliasi terintegrasi langsung di dalam dashboard AsistenToko — tidak perlu daftar platform terpisah.
              </li>

              <li>
                <strong>Aktifkan Menu Afiliasi:</strong><br />
                Buka menu <strong>Afiliasi</strong> dari Dashboard atau Profile Drawer, setujui ketentuan program, lalu klik <strong>Daftar Afiliasi AsistenToko</strong>. Anda langsung mendapatkan kode unik serta <strong>Link Afiliasi Otomatis</strong> (<code>app.asistentoko.com/lp?ref=KODE</code>).
              </li>

              <li>
                <strong>Bagikan Link Afiliasi Anda:</strong><br />
                Sebarkan link tersebut ke grup WhatsApp pedagang, media sosial, atau rekan pemilik toko. Saat calon pembeli membuka link dan memilih paket, mereka cukup mengisi email Gmail aktif di popup sebelum pembayaran — tanpa perlu mengetik kode referral manual.
              </li>

              <li>
                <strong>Komisi Masuk Otomatis &amp; Bisa Ditarik ke Rekening:</strong><br />
                Begitu pembayaran terverifikasi, komisi langsung masuk ke saldo afiliasi Anda. Lengkapi nomor rekening bank atau e-wallet, lalu ajukan penarikan kapan saja setelah saldo mencapai minimal <strong>Rp 100.000</strong> (diproses admin dalam 1x24 jam kerja).
              </li>
            </ol>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
              <a
                href="https://app.asistentoko.com/afiliasi"
                className="btn-primary"
                style={{ display: 'inline-block', padding: '12px 22px', fontSize: '14px' }}
              >
                Buka Dashboard Afiliasi →
              </a>
              <Link
                to="/#harga"
                className="btn-ghost"
                style={{ display: 'inline-block', padding: '12px 20px', fontSize: '14px' }}
              >
                Belum Punya Akun? Lihat Paket
              </Link>
            </div>
          </div>

          {/* Skema Komisi */}
          <div style={{ padding: '24px', backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', marginBottom: '12px' }}>
              Skema Komisi Afiliasi
            </h2>
            <p style={{ fontSize: '14.5px', color: '#475569', marginBottom: '16px' }}>
              Komisi berlaku untuk <strong>pembelian berbayar pertama kali</strong> pada paket berikut (cookie &amp; atribusi email aktif selama 30 hari):
            </p>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '2px solid #E2E8F0', textAlign: 'left' }}>
                    <th style={{ padding: '10px 12px', color: '#0F172A' }}>Paket Langganan</th>
                    <th style={{ padding: '10px 12px', color: '#0F172A' }}>Komisi Default</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '10px 12px' }}><strong>Paket Business 1 Bulan</strong></td>
                    <td style={{ padding: '10px 12px', color: '#15803D', fontWeight: 700 }}>20%</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '10px 12px' }}><strong>Paket Business 3 Bulan</strong></td>
                    <td style={{ padding: '10px 12px', color: '#15803D', fontWeight: 700 }}>25%</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '10px 12px' }}><strong>Paket Business 1 Tahun</strong></td>
                    <td style={{ padding: '10px 12px', color: '#15803D', fontWeight: 700 }}>30%</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '10px 12px' }}><strong>Paket Basic Lifetime</strong></td>
                    <td style={{ padding: '10px 12px', color: '#15803D', fontWeight: 700 }}>20%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p style={{ fontSize: '13px', color: '#64748B', marginTop: '14px', marginBottom: 0 }}>
              Catatan: Pembelian paket Basic berlangganan, Add-on, Free Trial, perpanjangan paket, maupun pembelian menggunakan akun/kode sendiri tidak mendapatkan komisi.
            </p>
          </div>
        </div>
      </div>

      <footer className="footer" style={{ paddingTop: '24px', paddingBottom: '24px' }}>
        <div className="container">
          <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
            <span>© {new Date().getFullYear()} AsistenToko. Hak cipta dilindungi.</span>
            <span>Dibuat dengan ❤️ untuk pemilik toko Indonesia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
