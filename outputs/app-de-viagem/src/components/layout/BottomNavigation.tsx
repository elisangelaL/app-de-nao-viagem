import { NavLink } from "react-router-dom";

export function BottomNavigation() {
  return (
    <nav className="bottom-nav" aria-label="Navegacao principal">
      <NavLink to="/" end>
        Inicio
      </NavLink>
      <NavLink to="/places/aitutaki">Mapa</NavLink>
      <NavLink to="/saved">Album</NavLink>
    </nav>
  );
}

