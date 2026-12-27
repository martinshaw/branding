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
  --brand-bar-height: 38px;
  --brand-kamon-size: 3.5rem;
  box-sizing: border-box;
  position: relative;
  display: flex;
  align-items: stretch;
  min-height: var(--brand-bar-height);
  width: 100%;
  padding: 0;
  background: transparent;
  color: var(--brand-foreground);
  overflow: visible;
}
.brand-header::before {
  content: "";
  position: absolute;
  z-index: 0;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: var(--brand-background);
  pointer-events: none;
}
.brand-header::after {
  content: "";
  position: absolute;
  z-index: 4;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--brand-border);
  pointer-events: none;
}
.brand-header *,
.brand-header *::before,
.brand-header *::after {
  box-sizing: border-box;
}
.brand-segment {
  --brand-arrow: 0.7rem;
  --brand-line: 1px;
  --brand-stroke: 1.5px;
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-height: var(--brand-bar-height);
  padding: 0.2rem 1.15rem 0.2rem 0.9rem;
  z-index: 1;
  pointer-events: none;
}
.brand-segment > a,
.brand-segment > button,
.brand-segment .brand-menu {
  pointer-events: auto;
}
.brand-segment:nth-of-type(2) {
  z-index: 2;
}
.brand-segment:first-of-type {
  z-index: 3;
}
.brand-segment + .brand-segment {
  margin-left: calc(var(--brand-arrow) * -1);
  padding-left: calc(1.3rem + var(--brand-arrow));
}
.brand-segment:first-of-type {
  padding-left: calc(0.75rem - 19px + var(--brand-kamon-size) + 1rem);
}
.brand-segment:not(:last-child),
.brand-segment:last-child {
  padding-right: calc(1.15rem + var(--brand-arrow));
}
.brand-segment::before {
  content: "";
  position: absolute;
  inset: 1px 0 2px 0;
  z-index: -2;
  background: var(--brand-background);
  pointer-events: none;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
.brand-segment:first-of-type:not(:last-child)::before {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow) - var(--brand-line)) 0,
    calc(100% - var(--brand-line)) 50%,
    calc(100% - var(--brand-arrow) - var(--brand-line)) 100%,
    0 100%
  );
}
.brand-segment:not(:first-of-type):not(:last-child)::before {
  clip-path: polygon(
    var(--brand-line) 0,
    calc(100% - var(--brand-arrow) - var(--brand-line)) 0,
    calc(100% - var(--brand-line)) 50%,
    calc(100% - var(--brand-arrow) - var(--brand-line)) 100%,
    var(--brand-line) 100%,
    calc(var(--brand-arrow) + var(--brand-line)) 50%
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
    var(--brand-line) 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    var(--brand-line) 100%,
    calc(var(--brand-arrow) + var(--brand-line)) 50%
  );
}
.brand-segment:hover::before,
.brand-segment:focus-within::before {
  background: color-mix(in srgb, var(--brand-foreground) 12%, var(--brand-background));
}
.brand-segment-border {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(var(--brand-border), var(--brand-border)) bottom / 100% 1px no-repeat;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
.brand-segment:first-of-type:not(:last-child) > .brand-segment-border,
.brand-segment:first-of-type:last-child > .brand-segment-border {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%
  );
}
.brand-segment:not(:first-of-type):not(:last-child) > .brand-segment-border,
.brand-segment:not(:first-of-type):last-child > .brand-segment-border {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%,
    var(--brand-arrow) 50%
  );
}
.brand-segment:not(:last-child)::after {
  content: "";
  position: absolute;
  top: 0;
  right: calc(var(--brand-line) * -1);
  z-index: 1;
  width: calc(var(--brand-arrow) + var(--brand-line));
  height: 100%;
  background: var(--brand-muted);
  pointer-events: none;
  clip-path: polygon(
    0 0,
    var(--brand-stroke) 0,
    100% 50%,
    var(--brand-stroke) 100%,
    0 100%,
    calc(100% - var(--brand-stroke)) 50%
  );
}
.brand-icon {
  position: absolute;
  top: 50%;
  left: calc(0.75rem - 19px);
  z-index: 3;
  width: var(--brand-kamon-size);
  height: var(--brand-bar-height);
  overflow: hidden;
  color: var(--brand-foreground);
  opacity: 0.4;
  pointer-events: none;
  transform: translateY(-50%);
  transform-origin: center;
}
.brand-icon svg {
  position: absolute;
  top: 50%;
  left: 0;
  display: block;
  width: var(--brand-kamon-size);
  height: var(--brand-kamon-size);
  transform: translateY(-50%);
}
.brand-name,
.brand-site,
.brand-type-button {
  color: inherit;
  text-decoration: none;
  font: inherit;
  cursor: pointer;
}
.brand-segment > .brand-name::before,
.brand-segment > .brand-site::before,
.brand-segment > .brand-type-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: pointer;
}
.brand-segment:first-of-type > .brand-name::before {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%
  );
}
.brand-segment:not(:first-of-type) > .brand-site::before,
.brand-segment:not(:first-of-type) > .brand-type-button::before {
  clip-path: polygon(
    0 0,
    calc(100% - var(--brand-arrow)) 0,
    100% 50%,
    calc(100% - var(--brand-arrow)) 100%,
    0 100%,
    var(--brand-arrow) 50%
  );
}
.brand-segment > .brand-name::after {
  content: "";
  position: absolute;
  top: 0;
  left: calc(0.75rem - 19px);
  z-index: 2;
  width: var(--brand-kamon-size);
  height: var(--brand-bar-height);
  cursor: pointer;
}
.brand-name {
  font-family: "Perfectly Nineties", "Source Sans 3", serif;
  font-weight: 400;
  font-style: normal;
  font-size: 1.05rem;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.brand-type {
  position: relative;
  z-index: 2;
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
  top: calc(100% + 0.5rem);
  left: 50%;
  z-index: 20;
  min-width: 9.5rem;
  width: max-content;
  max-width: calc(100vw - 1.5rem);
  margin: 0;
  padding: 0.28rem 0;
  list-style: none;
  background: var(--brand-background);
  color: var(--brand-foreground);
  border: 1px solid var(--brand-border);
  border-radius: 0.3rem;
  box-shadow: 0 8px 18px rgb(0 0 0 / 0.16);
  text-align: center;
  transform: translateX(-50%);
}
.brand-menu::before,
.brand-menu::after {
  content: "";
  position: absolute;
  left: 50%;
  pointer-events: none;
  transform: translateX(-50%);
}
.brand-menu::before {
  bottom: calc(100% + 1px);
  width: 0.78rem;
  height: 0.4rem;
  background: var(--brand-border);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}
.brand-menu::after {
  bottom: 100%;
  width: 0.62rem;
  height: 0.32rem;
  background: var(--brand-background);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}
.brand-menu[hidden] {
  display: none;
}
.brand-menu a {
  position: relative;
  display: block;
  padding: 0.32rem 0.95rem;
  color: inherit;
  text-decoration: none;
  font-size: 0.88rem;
  text-align: center;
  white-space: nowrap;
}
.brand-menu > li:first-child > a,
.brand-menu > li:first-child > .brand-menu-status {
  border-radius: 0.24rem 0.24rem 0 0;
}
.brand-menu > li:last-child > a,
.brand-menu > li:last-child > .brand-menu-status {
  border-radius: 0 0 0.24rem 0.24rem;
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
  width: max-content;
  max-width: calc(100vw - 1.5rem);
  margin: 0;
  padding: 0.2rem 0;
  list-style: none;
  background: var(--brand-background);
  color: var(--brand-foreground);
  border: 1px solid var(--brand-border);
  border-radius: 0.3rem;
  box-shadow: 0 8px 18px rgb(0 0 0 / 0.16);
  text-align: center;
}
.brand-menu > li:hover > .brand-submenu,
.brand-menu > li:focus-within > .brand-submenu,
.brand-submenu li:hover > .brand-submenu,
.brand-submenu li:focus-within > .brand-submenu {
  display: block;
}
.brand-submenu a {
  position: relative;
  display: block;
  padding: 0.32rem 0.95rem;
  color: inherit;
  text-decoration: none;
  font-size: 0.88rem;
  text-align: center;
  white-space: nowrap;
}
.brand-menu-branch {
  padding-left: 1.2rem;
  padding-right: 1.2rem;
}
.brand-menu-branch::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 0.46rem;
  width: 0.28rem;
  height: 0.28rem;
  border-top: 1px solid var(--brand-muted);
  border-right: 1px solid var(--brand-muted);
  transform: translateY(-58%) rotate(45deg);
  opacity: 0.72;
  pointer-events: none;
}
.brand-menu-status {
  display: block;
  padding: 0.32rem 0.95rem;
  color: var(--brand-muted);
  font-size: 0.88rem;
  text-align: center;
}
.brand-site {
  font-size: 0.92rem;
  white-space: nowrap;
}
.brand-status {
  display: flex;
  align-items: center;
  margin: 0;
  min-height: var(--brand-bar-height);
  padding: 0 0.7rem;
  color: var(--brand-muted);
  font-size: 0.88rem;
}
@media (max-width: 640px) {
  .brand-header {
    flex-wrap: wrap;
  }
  .brand-segment:first-of-type {
    padding-left: calc(0.6rem - 19px + var(--brand-kamon-size) + 0.85rem);
  }
  .brand-icon,
  .brand-segment > .brand-name::after {
    left: calc(0.6rem - 19px);
  }
  .brand-name {
    font-size: 0.98rem;
  }
  .brand-site,
  .brand-type-button {
    font-size: 0.84rem;
  }
  .brand-menu a,
  .brand-submenu a {
    white-space: normal;
  }
  .brand-submenu {
    position: static;
    left: auto;
    width: auto;
    max-width: none;
    box-shadow: none;
    border-left: 0;
    border-right: 0;
    border-radius: 0;
  }
}
`;
