export const HEADER_CSS = `
:host, .brand-header {
  --brand-background: #191a1a;
  --brand-foreground: #f2f2f2;
  --brand-muted: #b7b7b7;
  --brand-border: #3a3b3c;
  --brand-accent: #f2f2f2;
  display: block;
  font-family: "Source Sans 3", "Source Sans Pro", "Segoe UI", sans-serif;
}
.brand-header[data-font-pending="true"] .brand-name,
.brand-header[data-font-pending="true"] .brand-site,
.brand-header[data-font-pending="true"] .brand-type-button,
.brand-header[data-font-pending="true"] .brand-status,
.brand-header[data-font-pending="true"] .brand-menu {
  visibility: hidden;
}
.brand-header {
  --brand-bar-height: 2.35rem;
  box-sizing: border-box;
  display: flex;
  align-items: stretch;
  min-height: var(--brand-bar-height);
  width: max-content;
  max-width: 100%;
  padding: 0;
  background: transparent;
  color: var(--brand-foreground);
}
.brand-header *,
.brand-header *::before,
.brand-header *::after {
  box-sizing: border-box;
}
.brand-segment {
  --brand-arrow: 0.7rem;
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-height: calc(var(--brand-bar-height) - 1px);
  padding: 0.2rem 1.15rem 0.2rem 0.9rem;
}
.brand-segment + .brand-segment {
  margin-left: calc(var(--brand-arrow) * -1);
  padding-left: calc(1.3rem + var(--brand-arrow));
}
.brand-segment:first-of-type {
  padding-left: 0.85rem;
}
.brand-segment:not(:last-child),
.brand-segment:last-child {
  padding-right: calc(1.15rem + var(--brand-arrow));
}
.brand-segment::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--brand-background);
  border-bottom: 1px solid var(--brand-border);
  pointer-events: none;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
.brand-segment:first-of-type:not(:last-child)::before {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%
  );
}
.brand-segment:not(:first-of-type):not(:last-child)::before {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%,
    var(--brand-arrow) 50%
  );
}
.brand-segment:first-of-type:last-child::before {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%
  );
}
.brand-segment:not(:first-of-type):last-child::before {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%,
    var(--brand-arrow) 50%
  );
}
.brand-segment:hover::before,
.brand-segment:focus-within::before {
  background: color-mix(in srgb, var(--brand-foreground) 12%, var(--brand-background));
}
.brand-segment:hover .kamon-cutout,
.brand-segment:focus-within .kamon-cutout {
  fill: color-mix(in srgb, var(--brand-foreground) 12%, var(--brand-background));
}
.brand-segment:not(:last-child)::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: var(--brand-arrow);
  height: 100%;
  background: var(--brand-muted);
  pointer-events: none;
  clip-path: polygon(
    0 0,
    1.5px 0,
    100% 50%,
    1.5px 100%,
    0 100%,
    calc(100% - 1.5px) 50%
  );
}
.brand-icon {
  flex: 0 0 auto;
  width: 1.45rem;
  height: 1.45rem;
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
  font-size: 0.92rem;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.brand-type {
  position: relative;
  z-index: 1;
}
.brand-type-button {
  display: inline-flex;
  align-items: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--brand-muted);
  font-size: 0.88rem;
  white-space: nowrap;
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
.brand-menu {
  position: absolute;
  top: calc(100% + 0.2rem);
  left: 0.35rem;
  z-index: 20;
  min-width: 9.5rem;
  margin: 0;
  padding: 0.2rem 0;
  list-style: none;
  background: var(--brand-background);
  color: var(--brand-foreground);
  border: 1px solid var(--brand-border);
  box-shadow: 0 8px 18px rgb(0 0 0 / 0.16);
}
.brand-menu[hidden] {
  display: none;
}
.brand-menu a {
  display: block;
  padding: 0.32rem 0.95rem;
  color: inherit;
  text-decoration: none;
  font-size: 0.88rem;
}
.brand-menu a:hover,
.brand-menu a:focus-visible,
.brand-submenu a:hover,
.brand-submenu a:focus-visible {
  background: color-mix(in srgb, var(--brand-foreground) 10%, var(--brand-background));
  outline: none;
}
.brand-menu li {
  position: relative;
}
.brand-submenu {
  display: none;
  position: absolute;
  top: 0;
  left: calc(100% - 1px);
  z-index: 21;
  min-width: 9.5rem;
  margin: 0;
  padding: 0.2rem 0;
  list-style: none;
  background: var(--brand-background);
  color: var(--brand-foreground);
  border: 1px solid var(--brand-border);
  box-shadow: 0 8px 18px rgb(0 0 0 / 0.16);
}
.brand-menu > li:hover > .brand-submenu,
.brand-menu > li:focus-within > .brand-submenu,
.brand-submenu li:hover > .brand-submenu,
.brand-submenu li:focus-within > .brand-submenu {
  display: block;
}
.brand-submenu a {
  display: block;
  padding: 0.32rem 0.95rem;
  color: inherit;
  text-decoration: none;
  font-size: 0.88rem;
}
.brand-menu-status {
  display: block;
  padding: 0.32rem 0.95rem;
  color: var(--brand-muted);
  font-size: 0.88rem;
}
.brand-site {
  font-size: 0.92rem;
  white-space: nowrap;
}
.brand-status {
  display: flex;
  align-items: center;
  margin: 0;
  min-height: calc(var(--brand-bar-height) - 1px);
  padding: 0 0.7rem;
  color: var(--brand-muted);
  font-size: 0.88rem;
}
@media (max-width: 640px) {
  .brand-header {
    flex-wrap: wrap;
  }
  .brand-segment:first-of-type {
    padding-left: 0.65rem;
  }
  .brand-name,
  .brand-site,
  .brand-type-button {
    font-size: 0.84rem;
  }
}
`;
