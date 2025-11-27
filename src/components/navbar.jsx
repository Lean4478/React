import "./NavBar.css";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">GoAuto</h2>

      <ul className="navbar-links">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Autos</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>

      <CartWidget />
    </nav>
  );
};

export default NavBar;
