// Replace this with the real address that should receive booking requests.
const CONTACT_EMAIL = "unesite-email@primer.rs";

const form = document.querySelector("#booking-form");
const feedback = document.querySelector("#form-feedback");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

// Keep the date picker from offering dates in the past.
const dateField = document.querySelector("#date");
if (dateField) {
  dateField.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (!CONTACT_EMAIL || CONTACT_EMAIL === "unesite-email@primer.rs") {
      feedback.textContent = "Email adresa još nije podešena. Vlasnik sajta treba da je unese u fajlu app.js.";
      feedback.classList.add("error");
      return;
    }

    const data = new FormData(form);
    const subject = `Zahtev za pomoć — ${data.get("service")}`;
    const message = [
      "NOVI ZAHTEV ZA POMOĆ",
      "",
      `Ime i prezime: ${data.get("name")}`,
      `Telefon: ${data.get("phone")}`,
      `Usluga: ${data.get("service")}`,
      `Željeni datum: ${data.get("date") || "Nije naveden"}`,
      `Adresa/lokacija: ${data.get("location") || "Nije navedena"}`,
      "",
      "Dodatne informacije:",
      data.get("details") || "Nisu navedene",
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    feedback.textContent = "Otvara se vaša email aplikacija sa pripremljenim zahtevom. Pošaljite email da biste završili zakazivanje.";
    feedback.classList.remove("error");
  });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Otvori meni" : "Zatvori meni");
    mainNav.classList.toggle("is-open", !isOpen);
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Otvori meni");
      mainNav.classList.remove("is-open");
    });
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
