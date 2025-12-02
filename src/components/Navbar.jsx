import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h1>BookHub</h1>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/bookshop">Bookshop</Link>
        <Link to="/library">Library</Link>
        <Link to="/history">History</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}

export default Navbar;
