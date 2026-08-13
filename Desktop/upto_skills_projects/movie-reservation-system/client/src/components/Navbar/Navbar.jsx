import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        <span className="gold">CINÉ</span>
        <span>VAULT</span>
      </div>

      <nav className="nav-links">
        <a href="#">Films</a>

        <a href="#" className="active">
          My Bookings
        </a>
      </nav>

      <div className="user-section">
        <div className="user-info">
          <h4>poojitha</h4>
          <span>Member</span>
        </div>

        <button className="logout-btn">
          Sign out
        </button>
      </div>

    </header>
  );
}

export default Navbar;