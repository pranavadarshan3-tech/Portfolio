const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("open", !isExpanded);
});

navigation.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("open");
  });
});

document.querySelectorAll(".current-year").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

if ("IntersectionObserver" in window) {
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll(".skill-item").forEach((item) => skillObserver.observe(item));
} else {
  document.querySelectorAll(".skill-item").forEach((item) => item.classList.add("visible"));
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const formStatus = document.querySelector("#form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.classList.remove("error");

    const fields = [...contactForm.querySelectorAll("input, textarea")];
    fields.forEach((field) => field.removeAttribute("aria-invalid"));

    const invalidFields = fields.filter((field) => !field.validity.valid);
    if (invalidFields.length > 0) {
      invalidFields.forEach((field) => field.setAttribute("aria-invalid", "true"));
      formStatus.textContent = invalidFields.some((field) => field.validity.typeMismatch)
        ? "Please enter a valid email address."
        : "Please fill in each field before sending.";
      formStatus.classList.add("error");
      invalidFields[0].focus();
      return;
    }

    const formData = new FormData(contactForm);
    const subject = `Portfolio inquiry from ${formData.get("name")}`;
    const body = `${formData.get("message")}\n\nFrom: ${formData.get("name")}\nEmail: ${formData.get("email")}`;
    const mailto = `mailto:hello@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = "Your email app is opening with your message. Replace hello@example.com with your address in contact.html.";
    window.location.href = mailto;
  });
}
