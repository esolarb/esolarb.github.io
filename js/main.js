document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // PM Surya Ghar Subsidy & Savings Calculator (INR ₹)
  const capacityInput = document.getElementById("systemCapacity");
  const capacityDisplay = document.getElementById("capacityValue");
  const systemTypeSelect = document.getElementById("systemType");

  const subsidyAmountEl = document.getElementById("subsidyAmount");
  const monthlyGenerationEl = document.getElementById("monthlyGeneration");
  const annualSavingsEl = document.getElementById("annualSavings");
  const twentyFiveYearEl = document.getElementById("twentyFiveYearSavings");

  function updateCalculator() {
    if (!capacityInput || !systemTypeSelect) return;

    const kw = Number(capacityInput.value);
    const isOnGrid = systemTypeSelect.value === "ongrid";

    capacityDisplay.textContent = `${kw} kW`;

    // PM Surya Ghar Muft Bijli Yojana subsidy up to ₹85,000 for systems up to 3 kW
    let subsidy = 0;
    if (isOnGrid) {
      if (kw <= 1) {
        subsidy = 33000;
      } else if (kw <= 2) {
        subsidy = 66000;
      } else {
        subsidy = 85000;
      }
    }

    // Avg ~120 units (kWh) per kW per month in Manipur, ~₹7.5/unit savings
    const monthlyUnits = Math.round(kw * 120);
    const annualSavings = Math.round(monthlyUnits * 12 * 7.5);
    const twentyFiveYear = Math.round(annualSavings * 25);

    subsidyAmountEl.textContent = isOnGrid
      ? `₹${subsidy.toLocaleString("en-IN")}`
      : "₹0 (Hybrid/Off-Grid)";
    monthlyGenerationEl.textContent = `${monthlyUnits.toLocaleString("en-IN")} Units`;
    annualSavingsEl.textContent = `₹${annualSavings.toLocaleString("en-IN")}`;
    twentyFiveYearEl.textContent = `₹${twentyFiveYear.toLocaleString("en-IN")}`;
  }

  if (capacityInput && systemTypeSelect) {
    capacityInput.addEventListener("input", updateCalculator);
    systemTypeSelect.addEventListener("change", updateCalculator);
    updateCalculator();
  }

  // Completed Installations Slideshow
  const slides = document.querySelectorAll(".slide");
  const thumbs = document.querySelectorAll(".thumb-btn");
  const prevBtn = document.getElementById("slidePrev");
  const nextBtn = document.getElementById("slideNext");
  let currentSlide = 0;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    thumbs.forEach((t, i) => t.classList.toggle("active", i === currentSlide));
  }

  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener("click", () => showSlide(idx));
  });

  // Free Site Survey & Quote Form Handler
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phoneNum").value.trim();
      const kw = document.getElementById("desiredKw").value;

      formStatus.textContent = `Thank you, ${name}! Our Imphal engineering team has logged your ${kw} rooftop solar inquiry and will call ${phone} shortly.`;
      quoteForm.reset();
    });
  }
});
