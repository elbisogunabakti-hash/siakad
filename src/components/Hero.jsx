

function Hero(){
    return (
        <section className="hero-container">
            <div className="hero-left">
                <span className="badge" style={{ color: '#0284c7', backgroundColor: '#e0f2fe' }}>SIMRS Integrasi satusehat</span>
                <h1>Kelola Operasional Rumah Sakit Berbasis <span>Digital & Akurat</span></h1>
                <div style={{ marginBottom: '40px', marginTop: '20px' }}>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ margin: '16px 0', color: '#475569', fontSize: '16px' }}>
                            Rekam Medis Elektronik (RME) standar Kemenkes
                        </li>
                        <li style={{ margin: '16px 0', color: '#475569', fontSize: '16px' }}>
                            Manajemen Antrean, Farmasi, & Billing terintegrasi
                        </li>
                        <li style={{ margin: '16px 0', color: '#475569', fontSize: '16px' }}>
                            Laporan analitik performa rumah sakit real-time
                        </li>

                    </ul>
                </div>
                <button className="btn-cta" style={{ backgroundColor: '#0284c7' }}>Coba Fitur</button>
            </div>

            <div className="hero-right">
                <div className="mockup-card" style={{ background: 'linear-gradient(135deg, #e0f2fe 0%, #f0fdf4 100%)' }}>
                    <div className="mockup-header" style={{ color: '#0369a1', fontWeight: 'bold' }}>Dashboard Dokter</div>
                    <div style={{ margin: '20px', textAlign:'left', fontSize: '14px' }}>
                        <p style={{ fontWeight: 'bold', color: '#1e293b', }}>Pasien Aktif</p>
                        <div style={{ background: 'white', padding: '10px', borderRadius: '8px', marginTop: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                            <p style={{ margin: 0, fontWeight: 'bold', }}>Tuan Billy</p>
                            <small style={{ color: '#64748b' }}>Poli Spesialis Jantung</small>
                        </div>
                    </div>
                    <div className="mockup-input" style={{ backgroundColor: '#fff', color: '#94a3b8', border: '1px solid #e2e8f0' }}>Cari Rekam Medis</div>

                </div>
            </div>
            
        </section>



    );

}
export default Hero;