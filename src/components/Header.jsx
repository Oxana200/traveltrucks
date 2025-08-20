import { Link, NavLink } from "react-router-dom";

const navLinkStyle = ({ isActive }) => ({
  textDecoration: "none",
  padding: "8px 12px",
  fontWeight: isActive ? 700 : 500,
});

export default function Header() {
  return (
    <header role="banner" style={{ padding: "12px 20px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <Link
          to="/"
          aria-label="TravelTrucks — Home"
          style={{ textDecoration: "none", fontWeight: 800, fontSize: 20 }}
        >
          TravelTrucks
        </Link>

        <nav role="navigation" aria-label="Primary navigation" style={{ marginLeft: "auto" }}>
          <ul style={{ display: "flex", gap: 12, listStyle: "none", margin: 0, padding: 0 }}>
            <li>
              <NavLink to="/" end style={navLinkStyle}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/catalog" style={navLinkStyle}>
                Catalog
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
