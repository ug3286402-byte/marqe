// ==============================
 // GRAND AURA - WEBSITE SETTINGS
 // Replace the sample WhatsApp number below with the venue owner's number.
 // Use country code without +, spaces or dashes. Example: 923001234567
 // ==============================
const WHATSAPP_NUMBER = "923001234567";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

function whatsappUrl(message = "Hello, I would like to enquire about booking an event at Grand Aura Marquee.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.href = whatsappUrl();
  link.target = "_blank";
  link.rel = "noopener";
});

const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (WHATSAPP_NUMBER === "923001234567") {
    const proceed = confirm("This is a sample WhatsApp number. Continue for preview, or cancel and replace WHATSAPP_NUMBER in script.js with the venue owner's real number.");
    if (!proceed) return;
  }
  const data = new FormData(bookingForm);
  const message = [
    "Assalam-o-Alaikum! I would like to enquire about an event booking.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Event: ${data.get("event")}`,
    `Preferred date: ${data.get("date")}`,
    `Estimated guests: ${data.get("guests") || "Not specified"}`,
    `Details: ${data.get("message") || "None"}`
  ].join("\n");
  window.open(whatsappUrl(message), "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Prevent choosing a date in the past.
const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;
