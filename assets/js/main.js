// Shared header, footer, theme toggle and scroll animations.
// Edit the nav links or social links here once and every page updates.

const PAGES = [
  { href: "index.html",        label: "About",        id: "about" },
  { href: "beyond.html",       label: "Blog & Beyond", id: "beyond" },
  { href: "projects.html",     label: "Projects",     id: "projects" },
  { href: "publications.html", label: "Publications", id: "publications" },
  { href: "skills.html",       label: "Skills",       id: "skills" },
  { href: "cv.html",           label: "CV",           id: "cv" },
];

const SOCIAL = {
  email: "swayonbhunia121@gmail.com",
  github: "https://github.com/swayonbhunia",
  linkedin: "https://www.linkedin.com/in/swayonbhunia",
};

(function () {
  // Theme (remembered per browser)
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

  const current = document.body.dataset.page;

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <nav class="container nav" aria-label="Main">
      <a class="brand" href="index.html">Swayon<span>.</span></a>
      <div style="display:flex;gap:.5rem;align-items:center">
        <ul class="nav-links" id="nav-links">
          ${PAGES.map(p => `<li><a href="${p.href}" class="${p.id === current ? "active" : ""}">${p.label}</a></li>`).join("")}
        </ul>
        <button class="icon-btn" id="theme-toggle" aria-label="Toggle dark mode"></button>
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
      </div>
    </nav>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container">
      <span>© ${new Date().getFullYear()} Swayon Bhunia · Built with HTML, CSS & JS · Hosted on GitHub Pages</span>
      <span class="socials">
        <a href="mailto:${SOCIAL.email}">Email</a>
        <a href="${SOCIAL.github}" target="_blank" rel="noopener">GitHub</a>
        <a href="${SOCIAL.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
      </span>
    </div>`;
  document.body.append(footer);

  const themeBtn = document.getElementById("theme-toggle");
  const setIcon = () => { themeBtn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙"; };
  setIcon();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    setIcon();
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  const menuBtn = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });

  // Reveal on scroll
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }), { threshold: 0.1 })
    : null;
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("visible"));
})();
