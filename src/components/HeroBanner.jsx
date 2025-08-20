import { Link } from "react-router-dom";
import hero1x from "../assets/images/hero.webp";
import hero2x from "../assets/images/hero-2x.webp";

export default function HeroBanner() {
  const base = {
    minHeight: 420,
    display: "grid",
    alignItems: "center",
    padding: "56px 32px",
    borderRadius: 16,
    color: "#fff",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  // Підтримка ретини через image-set. Якщо браузер не підтримує — візьме перший url().
  const style = {
    ...base,
    backgroundImage: `url(${hero1x})`,
    // сучасні браузери візьмуть image-set
    backgroundImage: `image-set(url(${hero1x}) 1x, url(${hero2x}) 2x)`,
  };

  return (
    <section aria-label="Hero banner" style={{ marginBottom: 32 }}>
      <div style={style}>
        <div style={{ maxWidth: 560 }}>
          <h1 style={{ margin: 0, lineHeight: 1.15 }}>Campers of your dreams</h1>
          <p style={{ margin: "16px 0 24px", opacity: 0.95 }}>
            Choose your camper, explore reviews, book online.
          </p>
          <Link
            to="/catalog"
            style={{
              display: "inline-block",
              padding: "12px 20px",
              borderRadius: 10,
              textDecoration: "none",
              background: "#e44848",
              color: "#fff",
              fontWeight: 600,
            }}
          >
            View Now
          </Link>
        </div>
      </div>
    </section>
  );
}
