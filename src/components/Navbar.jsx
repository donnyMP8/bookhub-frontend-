import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">📚 BookHub</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/library">Library</Link>
        <Link to="/shop">Bookshop</Link>
        <Link to="/history">Borrow History</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}
