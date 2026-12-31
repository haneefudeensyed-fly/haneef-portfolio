(() => {
  const body = document.body;
  const themeButton = document.getElementById("theme");
  const menuButton = document.getElementById("menu");
  const navLinks = document.getElementById("links");
  const topButton = document.getElementById("top");
  const header = document.querySelector(".site-header");

  if (!themeButton || !menuButton || !navLinks || !topButton || !header) return;

  const setTheme = (dark) => {
    body.classList.toggle("night", dark);
    themeButton.textContent = dark ? "☼" : "☾";
    themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch (_) {}
  };

  let savedTheme = null;
  try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (_) {}
  setTheme(savedTheme === "dark");

  themeButton.addEventListener("click", () => setTheme(!body.classList.contains("night")));

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "Menu";
    });
  });

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  body.appendChild(progress);

  const updateScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0) + "%";
    topButton.classList.toggle("show", window.scrollY > 450);
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  updateScroll();

  topButton.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...navLinks.querySelectorAll("a")];

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    document.querySelectorAll("main section:not(.hero), .skill-card, .experience-item, .project-card, .education-card, .interest-list p")
      .forEach((element) => {
        element.classList.add("reveal-on-scroll");
        revealObserver.observe(element);
      });

    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => activeObserver.observe(section));
  }
})();