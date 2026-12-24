import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div
        className="logo"
        onClick={() => (window.location.href = "/")}
        style={{ cursor: "pointer" }}
      >
        <span>🦚</span>
        <h2>
          Krishna's <br /> Mirror
        </h2>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li className="active">Home</li>
        <li>About Book</li>
        <li>About Author</li>
        <li>Shop</li>
        <li>Contact</li>
      </ul>

      {/* Icons */}
      <div className="nav-icons">
        <span>⌕</span>
        <span className="cart">
          🛒<small>0</small>
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
