import "@martinshaw/header-element";
import { DEFAULT_PALETTE_ID, PALETTES } from "./palettes.js";

const header = document.querySelector("martin-brand-header");
const switcher = document.querySelector(".palette-switcher");

function applyPalette(id) {
  const selected = PALETTES.find((item) => item.id === id) ?? PALETTES[0];
  if (header) {
    header.palette = selected.palette;
    header.setAttribute("palette", JSON.stringify(selected.palette));
  }
  for (const button of switcher?.querySelectorAll("button") ?? []) {
    button.setAttribute("aria-pressed", String(button.dataset.palette === selected.id));
  }
}

if (switcher) {
  for (const item of PALETTES) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.palette = item.id;
    button.textContent = item.label;
    button.addEventListener("click", () => applyPalette(item.id));
    switcher.append(button);
  }
}

applyPalette(DEFAULT_PALETTE_ID);
