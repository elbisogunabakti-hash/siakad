

function Navbar(){
    return (
        <nav className="navbar">
        <div className="logo" style={{ color: '#0284c7', fontWeight: 'bold' }}>
            Medi<span style={{ color: '#0f172a' }}>SIMRS</span>
        </div>
        <ul className="nav-links">
            <li><a href="#fitur">Fitur Utama</a></li>
            <li><a href="#layanan">Layanan Medis</a></li>
            <li><a href="#integrasi">Integrasi</a></li>
        </ul>
        <div  className="nav-auth">
            <button className="btn-login">Login</button>
            <button className="btn-signup">Sign Up</button>
        </div>
        </nav>
    );
}
export default Navbar;