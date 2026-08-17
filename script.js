const themeButton = document.querySelector("#themeButton");
const themeIcon = themeButton.querySelector("span");
const savedTheme = localStorage.getItem("novastack-theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  themeButton.setAttribute("aria-pressed", "true");
  themeIcon.textContent = "☾";
}

themeButton.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeButton.setAttribute("aria-pressed", String(isLight));
  themeIcon.textContent = isLight ? "☾" : "☀";
  localStorage.setItem("novastack-theme", isLight ? "light" : "dark");
});

document.querySelector("#currentYear").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
