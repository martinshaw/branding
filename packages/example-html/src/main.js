import "@martinshaw/header-element";

const header = document.querySelector("martin-brand-header");
const toggle = document.querySelector("#palette-toggle");
let override = false;

const palette = {
  background: "#14261f",
  foreground: "#e8f7ef",
  muted: "#a9d0be",
  border: "#2f5b49",
  accent: "#ffffff",
};

toggle?.addEventListener("click", () => {
  override = !override;
  if (header) header.palette = override ? palette : undefined;
  toggle.textContent = override ? "Use schema palette" : "Override palette";
});
