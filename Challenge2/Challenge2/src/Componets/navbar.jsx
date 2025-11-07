import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo links */}
      <div className="logo">
        <a href="/">Logo</a>
      </div>

      {/* Hamburger rechts */}
      <div className="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
