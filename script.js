const langBtn = document.getElementById("lang-btn");
const exploreBtn = document.getElementById("explore-btn");
const productsSection = document.getElementById("products");

let currentLang = "en";

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  langBtn.textContent = currentLang === "en" ? "AR" : "EN";

  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });

  document.body.style.direction = currentLang === "ar" ? "rtl" : "ltr";
});

// إظهار الكتالوج عند الضغط
exploreBtn.addEventListener("click", () => {
  productsSection.classList.remove("hidden");
  productsSection.scrollIntoView({ behavior: "smooth" });
});
