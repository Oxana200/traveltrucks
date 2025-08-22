// Header.jsx
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

const navLinkClassName = ({ isActive }) =>
  [styles.navLink, isActive ? styles.navLinkActive : ""].filter(Boolean).join(" ");

export default function Header() {
  return (
    <header role="banner" className={styles.header}>
      <div className={styles.container}>
        <span className={styles.brand}>
          Travel<span className={styles.brandEnd}>Trucks</span>
        </span>

        <nav role="navigation" aria-label="Primary navigation" className={styles.nav}>
          <ul className={styles.navList}>
            <li>
              <NavLink to="/" end className={navLinkClassName}>
                Home
              </NavLink>
            </li>
            <li>
              {/* ✅ додано end */}
              <NavLink to="/catalog" end className={navLinkClassName}>
                Catalog
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
