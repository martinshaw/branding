import assert from "node:assert/strict";
import test from "node:test";
import { menuFromHomepage } from "../dist/homepage.js";

const HOMEPAGE = `<!DOCTYPE html><html><body><main>
<section class="hero"><h1>Martin Shaw</h1></section>
<section id="recent"><h2>Recent</h2>
  <article><h3 class="project__name"><a href="https://github.com/martinshaw/laravel-go-tenancy">laravel-go-tenancy</a></h3></article>
</section>
<section id="usable"><h2>Complete Open-Source Packages &amp; Projects</h2>
  <article><h3 class="project__name"><a href="https://github.com/martinshaw/decomposer">decomposer</a></h3></article>
</section>
<section id="work"><h2>Work</h2>
  <article><h3 class="role__org">Wealth at Work</h3></article>
  <h3 class="section__subtitle">Education</h3>
  <article><h4 class="role__org role__org--small">Linux Essentials</h4></article>
</section>
<section id="contact"><h2>Contact</h2>
  <ul>
    <li><span class="contact__label">Email</span><a href="mailto:hello@martinshaw.co">hello@martinshaw.co</a></li>
    <li><span class="contact__label">CV</span><a href="/Martin Shaw - Curriculum Vitae.pdf">View</a><a href="/Martin Shaw - Curriculum Vitae.pdf" download>Download</a></li>
  </ul>
</section>
</main></body></html>`;

test("schema uses homepage section headings and their listings", () => {
  const menu = menuFromHomepage(HOMEPAGE);

  assert.deepEqual(
    menu.map((item) => item.label),
    ["Recent", "Open-Source", "Work", "Contact"],
  );
  assert.equal(menu[0].href, "https://martinshaw.github.io/#recent");
  assert.deepEqual(menu[0].items, [
    { label: "laravel-go-tenancy", href: "https://github.com/martinshaw/laravel-go-tenancy" },
  ]);
  assert.deepEqual(menu[1].items, [
    { label: "decomposer", href: "https://github.com/martinshaw/decomposer" },
  ]);
  assert.equal(menu[2].href, "https://martinshaw.github.io/#work");
  assert.equal(menu[2].items, undefined);
  assert.deepEqual(menu[3].items, [
    { label: "Email", href: "mailto:hello@martinshaw.co" },
    { label: "CV View", href: "https://martinshaw.github.io/Martin%20Shaw%20-%20Curriculum%20Vitae.pdf" },
    { label: "CV Download", href: "https://martinshaw.github.io/Martin%20Shaw%20-%20Curriculum%20Vitae.pdf" },
  ]);
});
