export const HEADER_CSS = `
:host, .brand-header {
  --brand-background: #191a1a;
  --brand-foreground: #f2f2f2;
  --brand-muted: #b7b7b7;
  --brand-border: #3a3b3c;
  --brand-accent: #f2f2f2;
  display: block;
  font-family: "Source Sans Pro", "Segoe UI", sans-serif;
}
.brand-header {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-height: 4.25rem;
  padding: 0.7rem 1rem;
  background: var(--brand-background);
  color: var(--brand-foreground);
  border-bottom: 1px solid var(--brand-border);
}
.brand-header *,
.brand-header *::before,
.brand-header *::after {
  box-sizing: border-box;
}
.brand-icon {
  flex: 0 0 auto;
  width: 2.85rem;
  height: 2.85rem;
  color: var(--brand-foreground);
}
.brand-icon svg {
  display: block;
  width: 100%;
  height: 100%;
}
.brand-icon .kamon-cutout {
  fill: var(--brand-background);
}
.brand-name,
.brand-site,
.brand-type-button {
  color: inherit;
  text-decoration: none;
  font: inherit;
}
.brand-name {
  font-size: 1.15rem;
  letter-spacing: 0.01em;
}
.brand-sep {
  color: var(--brand-muted);
  font-size: 1.05rem;
}
.brand-type {
  position: relative;
}
.brand-type-button {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
  padding: 0.15rem 0;
  border: 0;
  background: transparent;
  color: var(--brand-muted);
  cursor: pointer;
}
.brand-type-button:hover,
.brand-type-button:focus-visible,
.brand-name:hover,
.brand-site:hover,
.brand-name:focus-visible,
.brand-site:focus-visible {
  color: var(--brand-accent);
  outline: none;
}
.brand-type-button:focus-visible,
.brand-name:focus-visible,
.brand-site:focus-visible,
.brand-menu a:focus-visible {
  box-shadow: 0 0 0 2px var(--brand-accent);
}
.brand-caret {
  width: 0.55rem;
  height: 0.55rem;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: translateY(-1px) rotate(45deg);
}
.brand-type-button[aria-expanded="true"] .brand-caret {
  transform: translateY(2px) rotate(225deg);
}
.brand-menu {
  position: absolute;
  top: calc(100% + 0.45rem);
  left: 0;
  z-index: 20;
  min-width: 11rem;
  margin: 0;
  padding: 0.35rem 0;
  list-style: none;
  background: var(--brand-background);
  color: var(--brand-foreground);
  border: 1px solid var(--brand-border);
  box-shadow: 0 10px 24px rgb(0 0 0 / 0.18);
}
.brand-menu[hidden] {
  display: none;
}
.brand-menu a {
  display: block;
  padding: 0.45rem 0.8rem;
  color: inherit;
  text-decoration: none;
}
.brand-menu a:hover,
.brand-menu a:focus-visible {
  background: color-mix(in srgb, var(--brand-foreground) 10%, var(--brand-background));
  outline: none;
}
.brand-site {
  font-size: 1.05rem;
}
.brand-status {
  color: var(--brand-muted);
  font-size: 0.95rem;
}
@media (max-width: 640px) {
  .brand-header {
    flex-wrap: wrap;
    gap: 0.45rem 0.65rem;
  }
  .brand-icon {
    width: 2.35rem;
    height: 2.35rem;
  }
  .brand-name,
  .brand-site {
    font-size: 1rem;
  }
}
`;
