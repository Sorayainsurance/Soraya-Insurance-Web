"use strict";

const products = [
  {
    id: "vida-indexada", title: "Vida universal indexada", category: "Vida", subtitle: "Protección permanente · IUL",
    description: "La vida universal indexada (IUL) combina protección por fallecimiento y una cuenta de valor en efectivo. La acreditación de intereses depende de la fórmula del contrato vinculada a un índice.",
    points: ["Revisa las primas, los cargos y el tiempo que deseas mantener la póliza.", "Soraya puede explicarte qué valores están garantizados y cuáles dependen del rendimiento."]
  },
  {
    id: "salud-individual", title: "Salud individual", category: "Salud", subtitle: "Planes del Mercado de Seguros · ACA",
    description: "Explora los planes de salud individuales y familiares del Mercado de Seguros Médicos. Las opciones y la posible ayuda para pagar la prima dependen de tu zona y de tu situación familiar.",
    points: ["Compara redes de médicos, medicamentos, primas y deducibles.", "Consulta los períodos de inscripción aplicables a tu situación."]
  },
  {
    id: "gastos-finales", title: "Gastos finales", category: "Vida", subtitle: "Apoyo para tus seres queridos",
    description: "Un seguro de gastos finales ofrece un beneficio por fallecimiento que tus beneficiarios pueden usar para cubrir servicios funerarios y otros gastos pendientes.",
    points: ["Elige un monto de protección acorde a lo que deseas cubrir.", "Conoce los requisitos y los posibles períodos de espera de cada plan."]
  },
  {
    id: "vida-temporal", title: "Vida a término", category: "Vida", subtitle: "Protección por un plazo definido",
    description: "El seguro de vida a término protege a tus beneficiarios durante el plazo contratado. Puede ser una opción si quieres respaldar a tu familia mientras pagas una hipoteca o crías a tus hijos.",
    points: ["Compara el plazo con la duración de tus compromisos financieros.", "Revisa el beneficio por fallecimiento y las condiciones de renovación."]
  },
  {
    id: "medicare", title: "Planes de Medicare", category: "Salud", subtitle: "Orientación para elegir tu plan",
    description: "Recibe orientación para entender las opciones de cobertura relacionadas con Medicare que puedes considerar según tu elegibilidad y tu lugar de residencia.",
    points: ["Revisa tus médicos, recetas y necesidades de atención.", "Conversa sobre costos, redes y fechas de inscripción."]
  },
  {
    id: "dental-vision", title: "Dental y visión", category: "Salud", subtitle: "Cuida tu sonrisa y tu vista",
    description: "Conoce opciones para tu atención dental y visual. Soraya te ayuda a revisar qué servicios contempla cada plan y qué proveedores participan en tu zona.",
    points: ["Consulta los beneficios para revisiones, limpiezas y exámenes visuales.", "Revisa límites, copagos y posibles períodos de espera."]
  }
];

const $ = (selector) => document.querySelector(selector);
const cards = $("#cards");
const detail = $("#product-dialog");
const leadDialog = $("#form-dialog");
const form = $("#lead-form");
const filters = Array.from(document.querySelectorAll(".filter"));
const interest = $("#interest");
const nav = $("#nav");
const menuToggle = $(".menu-toggle");
const productMenu = $("#product-menu");
const productMenuButton = $(".nav-product-button");
let selectedProduct;
let returnFocus;
const coverageTemplate = $("#coverage-template");
for (const product of products) {
  const card = coverageTemplate.content.firstElementChild.cloneNode(true);
  card.dataset.category = product.category;
  card.setAttribute("aria-label", "Ver detalles de " + product.title);
  card.querySelector("img").src = "assets/" + product.id + ".webp";
  card.querySelector(".category-pill").textContent = product.category;
  card.querySelector(".card-title").textContent = product.title;
  card.querySelector(".card-sub").textContent = product.subtitle;
  card.addEventListener("click", () => showProduct(product, card));
  cards.append(card);
  interest.add(new Option(product.title, product.title));
}

function filterProducts(category) {
  let count = 0;
  for (const card of cards.children) {
    card.hidden = category !== "Todos" && card.dataset.category !== category;
    if (!card.hidden) count++;
  }
  for (const filter of filters) {
    const active = filter.dataset.filter === category;
    filter.classList.toggle("active", active);
    filter.setAttribute("aria-pressed", String(active));
  }
  $("#filter-result").textContent = count + " coberturas disponibles.";
}
filters.forEach(button => button.addEventListener("click", () => filterProducts(button.dataset.filter)));

function setProductMenu(open) {
  productMenu.hidden = !open;
  productMenuButton.setAttribute("aria-expanded", String(open));
}
function setMobileMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menuToggle.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
  if (!open) setProductMenu(false);
}
productMenuButton.addEventListener("click", () => setProductMenu(productMenu.hidden));
menuToggle.addEventListener("click", () => setMobileMenu(!nav.classList.contains("open")));
nav.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  if (link.dataset.navFilter) filterProducts(link.dataset.navFilter);
  setMobileMenu(false);
});
document.addEventListener("click", event => {
  if (!event.target.closest(".nav-products")) setProductMenu(false);
  if (!event.target.closest(".navbar") && nav.classList.contains("open")) setMobileMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (!productMenu.hidden) {
    setProductMenu(false);
    productMenuButton.focus();
  } else if (nav.classList.contains("open")) {
    setMobileMenu(false);
    menuToggle.focus();
  }
});
matchMedia("(max-width:940px)").addEventListener("change", () => setMobileMenu(false));

const observedSections = [$(".hero"), $("#seguros"), $("#nosotros"), $("#testimonios"), $("#preguntas")];
const sectionLinks = Array.from(nav.querySelectorAll(".nav-link"));
function syncNavigation() {
  let active = 0;
  observedSections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.33) active = index;
  });
  sectionLinks.forEach((link, index) => {
    link.classList.toggle("current", index === active);
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
let scrollPending = false;
window.addEventListener("scroll", () => {
  if (scrollPending) return;
  scrollPending = true;
  requestAnimationFrame(() => { syncNavigation(); scrollPending = false; });
}, { passive: true });
syncNavigation();

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function enableMotion() {
  document.documentElement.classList.add("motion-on");
  $("#enable-motion").hidden = true;
  document.addEventListener("animationend", event => {
    if (event.animationName === "reveal-up") event.target.classList.remove("reveal-in");
  });
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.1) continue;
      revealObserver.unobserve(entry.target);
      entry.target.classList.remove("reveal-pending");
      entry.target.classList.add("reveal-in");
    }
  }, { threshold: 0.1 });
  const revealTargets = document.querySelectorAll([
    ".hero-content > *", ".solutions .eyebrow", ".section-top", ".card",
    ".about-intro", ".ceo-portrait", ".about-copy", ".testimonials-layout > *",
    ".faq-grid > div:first-child", ".faq-list details", ".footer-main > div"
  ].join(", "));
  revealTargets.forEach(element => {
    element.classList.add("reveal-pending");
    revealObserver.observe(element);
  });

  const clientCount = $("#client-count");
  const finalText = clientCount.textContent;
  const total = Number(finalText.replaceAll(".", ""));
  const numberFormat = new Intl.NumberFormat("es-CO");
  const duration = 2400;
  let frame;
  clientCount.textContent = "0";

  const countObserver = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.5) return;
    countObserver.disconnect();
    let start;

    function updateCount(now) {
      start ??= now;
      const progress = Math.max(0, (now - start) / duration);
      if (progress >= 1) {
        clientCount.textContent = finalText;
        return;
      }
      const eased = 1 - (1 - progress) ** 2;
      clientCount.textContent = numberFormat.format(Math.floor(total * eased));
      frame = requestAnimationFrame(updateCount);
    }
    frame = requestAnimationFrame(updateCount);
  }, { threshold: 0.5 });
  countObserver.observe(clientCount.closest(".client-stat"));

  reducedMotion.addEventListener("change", () => {
    revealObserver.disconnect();
    countObserver.disconnect();
    cancelAnimationFrame(frame);
    clientCount.textContent = finalText;
    revealTargets.forEach(element => element.classList.remove("reveal-in", "reveal-pending"));
    document.documentElement.classList.remove("motion-on");
    if (reducedMotion.matches) $("#enable-motion").hidden = false;
    else enableMotion();
  }, { once: true });
}

if ("IntersectionObserver" in window) {
  $("#enable-motion").addEventListener("click", enableMotion);
  const manualPreview = new URLSearchParams(location.search).get("demo") === "animaciones";
  if (reducedMotion.matches || manualPreview) {
    if (manualPreview) $("#enable-motion").textContent = "Ver animaciones";
    $("#enable-motion").hidden = false;
  } else {
    enableMotion();
  }
}

function showProduct(product, trigger) {
  selectedProduct = product;
  returnFocus = trigger;
  $("#detail-image").style.backgroundImage = 'url("assets/' + product.id + '.webp")';
  $("#product-category").textContent = "Seguros de " + product.category.toLowerCase();
  $("#product-title").textContent = product.title;
  $("#product-description").textContent = product.description;
  $("#product-points").replaceChildren(...product.points.map(point => {
    const li = document.createElement("li");
    li.textContent = point;
    return li;
  }));
  detail.showModal();
  detail.scrollTop = 0;
}

for (const dialog of [leadDialog, detail]) {
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) returnFocus?.focus({ preventScroll: true });
  });
}

const today = new Date();
const localDate = [today.getFullYear(), String(today.getMonth()+1).padStart(2,"0"), String(today.getDate()).padStart(2,"0")].join("-");
$("#preferred-date").min = localDate;
$("#birth").max = localDate;
$("#year").textContent = today.getFullYear();

function syncIntent() {
  const isQuote = $("#intent").value === "Cotización";
  $("#date-wrap").hidden = isQuote;
  $("#preferred-date").disabled = isQuote;
}
$("#intent").addEventListener("change", syncIntent);

function showStep(second, focus = true) {
  $("#step-one").hidden = second;
  $("#step-two").hidden = !second;
  form.hidden = false;
  $("#form-finished").hidden = true;
  leadDialog.scrollTop = 0;
  if (focus) $(second ? "#first-name" : "#intent").focus({ preventScroll: true });
}
function openLead(intent, productTitle, trigger) {
  if (trigger) returnFocus = trigger;
  form.reset();
  $("#intent").value = intent;
  interest.value = productTitle || "Quiero orientación";
  syncIntent();
  showStep(false, false);
  leadDialog.showModal();
  leadDialog.scrollTop = 0;
}
document.querySelectorAll("[data-form]").forEach(button => button.addEventListener("click", () => openLead(button.dataset.form, "", button)));
$("#product-quote").addEventListener("click", () => {
  detail.close();
  openLead("Cotización", selectedProduct.title);
});
$("#next").addEventListener("click", () => {
  if ($("#preferred-date").reportValidity()) showStep(true);
});
$("#back").addEventListener("click", () => showStep(false));
$("#edit-lead").addEventListener("click", () => showStep(true));

function spanishDate(value) {
  const [year, month, day] = value.split("-");
  return [day, month, year].join("/");
}
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!$("#step-one").hidden) {
    $("#next").click();
    return;
  }
  if (!form.reportValidity()) return;
  const value = name => form.elements.namedItem(name).value.trim();
  const appointment = value("intent") === "Cita";
  const lines = [
    "Hola, Soraya. Quisiera " + (appointment ? "agendar una asesoría." : "solicitar una cotización."),
    "Nombre: " + value("first-name") + " " + value("last-name"),
    "Celular: (" + value("area") + ") " + value("phone"),
    "Correo: " + value("email"),
    "Seguro de interés: " + value("interest")
  ];
  if (appointment && value("preferred-date")) lines.push("Fecha de preferencia: " + spanishDate(value("preferred-date")));
  if (value("birth")) lines.push("Fecha de nacimiento: " + spanishDate(value("birth")));
  if (value("notes")) lines.push("Mi consulta: " + value("notes"));
  const url = new URL("https://wa.me/17735012673");
  url.searchParams.set("text", lines.join("\n"));
  $("#reopen").href = url.href;
  window.open(url.href, "_blank", "noopener,noreferrer");
  form.hidden = true;
  $("#form-finished").hidden = false;
  $("#reopen").focus();
});
leadDialog.addEventListener("close", () => {
  form.reset();
  $("#reopen").removeAttribute("href");
});
