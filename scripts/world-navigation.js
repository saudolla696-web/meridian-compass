/* global mountShield, images, appPort */
// Inline navigation for the downloadable preview. Keep the WebGL scene alive.
let activePage;
// The browser blocks top-level data URLs. Reuse a local object URL per full-page capture.
const captureUrls = new Map();
function captureUrl(src) {
  if (!captureUrls.has(src)) {
    const [header, encoded] = images[src].split(",");
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    captureUrls.set(src, URL.createObjectURL(new Blob([bytes], { type: header.slice(5, -7) })));
  }
  return captureUrls.get(src);
}
const menu = () => document.getElementById("site-menu");
const toggle = () => document.querySelector("header button");
let solidHeader;
function scrollHeader() {
  const solid = window.scrollY > 24 || !menu().hidden;
  if (solidHeader === solid) return;
  solidHeader = solid;
  document.querySelector("header").style.background = solid ? "#010507" : "transparent";
}
function setMenu(open) {
  menu().hidden = !open;
  menu().inert = !open;
  document.querySelector(".menu-backdrop").hidden = !open;
  toggle().setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
  for (const element of document.querySelectorAll("body > main, body > footer, .motion-switch")) {
    element.inert = open;
  }
  scrollHeader();
}
// Capture the open drawer, then switch only the page content. A same-page hash
// keeps its native scroll behaviour and never triggers a full-page animation.
function showPage() {
  const [path, anchor] = location.hash.slice(2).split("#");
  const route = path === "/contact" && anchor === "audit" ? "/contact?service=audit" : path;
  const page = document.getElementById("page" + route) || document.getElementById("page/");
  const changed = page !== activePage;
  const fromMenu = changed && activePage && !menu().hidden;
  const animate =
    fromMenu &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !document.body.classList.contains("motion-paused");
  if (changed) {
    const next = page.content.cloneNode(true);
    // Offline copies keep using the hosted sign-in. No credentials enter this file.
    if (["127.0.0.1", "localhost"].includes(location.hostname)) {
      const login = new URL("/admin/login", location.origin);
      if (appPort) login.port = appPort;
      next.querySelector("[data-admin-link]").href = login.href;
    }
    if (!activePage) {
      document.body.prepend(next);
    } else {
      setMenu(false);
      // Keep the toggle mounted and clickable while the drawer closes.
      const sections = ["a.sr-only", "footer"];
      if (path === "/dubai" || activePage.id === "page/dubai") sections.push("header");
      for (const selector of sections) {
        document.querySelector(selector).replaceWith(next.querySelector(selector));
      }
      for (const item of document.querySelectorAll("header a[href^='#!']")) {
        if (item.hash === "#!" + (path || "/")) item.setAttribute("aria-current", "page");
        else item.removeAttribute("aria-current");
      }
      document.querySelector("main").replaceChildren(...next.querySelector("main").childNodes);
    }
    solidHeader = undefined;
    for (const source of document.querySelectorAll("source[data-source]:not([srcset])"))
      source.srcset = images[source.dataset.source];
    for (const img of document.querySelectorAll("img[data-image]:not([src])"))
      img.src = images[img.dataset.image];
    for (const link of document.querySelectorAll("[data-view]"))
      link.href = captureUrl(link.dataset.view);
    if (!activePage) mountShield(document.querySelector(".shield-world"));
    activePage = page;
    document.title = page.dataset.title;
  }
  const target = anchor && document.getElementById(anchor);
  const behavior = changed ? "instant" : "auto";
  if (target) target.scrollIntoView({ behavior });
  else window.scrollTo({ top: 0, behavior });
  if (fromMenu) document.querySelector("main").focus({ preventScroll: true });
  scrollHeader();
  if (animate)
    document
      .querySelector("main")
      .animate?.([{ opacity: 0.35 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu().hidden) {
    setMenu(false);
    toggle().focus();
  }
});
document.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  if (!form.matches("[data-enquiry]")) return;
  const fields = new FormData(form);
  const kind = form.dataset.enquiry;
  const subject =
    kind === "audit"
      ? "Visibility Audit"
      : kind === "dubai"
        ? "Dubai quote (AED)"
        : "Project quote";
  const service = form.querySelector("select")?.selectedOptions[0].textContent;
  const body = [
    subject,
    service,
    fields.get("name"),
    fields.get("business"),
    fields.get("contact"),
    fields.get("website"),
    fields.get("message"),
  ]
    .filter(Boolean)
    .join("\n");
  location.href =
    "mailto:saud@meridiandigital.co.za?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
});
document.addEventListener("click", (event) => {
  if (event.target.closest("header button")) return setMenu(menu().hidden);
  const link = event.target.closest('a[href^="#!"]');
  if (!menu().hidden) {
    if (
      link &&
      menu().contains(link) &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      event.button === 0
    ) {
      event.preventDefault();
      if (link.hash !== location.hash) history.pushState(null, "", link.hash);
      if (document.getElementById("page" + link.hash.slice(2)) === activePage) {
        setMenu(false);
        toggle().focus();
      }
      return showPage();
    }
    setMenu(false);
  }
  if (link && link.hash === location.hash) {
    event.preventDefault();
    return showPage();
  }
  const faq = event.target.closest(".faq-list button");
  if (!faq) return;
  const open = faq.getAttribute("aria-expanded") === "false";
  for (const item of faq.closest(".faq-list").querySelectorAll("button")) {
    const expanded = item === faq && open;
    if (item.getAttribute("aria-expanded") === String(expanded)) continue;
    item.setAttribute("aria-expanded", String(expanded));
    item.lastElementChild.style.transform = expanded ? "rotate(45deg)" : "none";
    const answer = document.getElementById(item.getAttribute("aria-controls"));
    answer.inert = !expanded;
    answer.setAttribute("aria-hidden", String(!expanded));
  }
});
history.scrollRestoration = "manual";
window.addEventListener("scroll", scrollHeader, { passive: true });
window.addEventListener("hashchange", showPage);
showPage();
