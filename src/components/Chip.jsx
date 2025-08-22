// components/Chip.jsx
import styles from "./Chip.module.css";

/**
 * variant: "tile" | "pill"
 * interactive: коли false — рендеримо <span>, курсор звичайний
 */
export default function Chip({
  active = false,
  onClick,
  icon: Icon,
  label,
  variant = "tile",
  className = "",
  interactive = true,
}) {
  const root = [
    styles.chip,
    styles[`variant_${variant}`],
    active ? styles.active : "",
    !interactive ? styles.static : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const Tag = interactive ? "button" : "span";
  const interactiveProps = interactive
    ? { type: "button", onClick, "aria-pressed": !!active, title: label }
    : { "aria-label": label };

  return (
    <Tag className={root} {...interactiveProps}>
      {Icon ? <Icon className={styles.chipIcon} aria-hidden="true" /> : null}
      <span>{label}</span>
    </Tag>
  );
}
