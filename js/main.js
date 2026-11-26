document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Interactive Solar Savings Calculator
  const billInput = document.getElementById("monthlyBill");
  const billDisplay = document.getElementById("billValue");
  const sunSelect = document.getElementById("sunExposure");

  const systemSizeEl = document.getElementById("systemSize");
  const annualSavingsEl = document.getElementById("annualSavings");
  const twentyFiveYearEl = document.getElementById("twentyFiveYearSavings");
  const co2OffsetEl = document.getElementById("co2Offset");

  function updateCalculator() {
    if (!billInput || !sunSelect) return;

    const monthlyBill = Number(billInput.value);
    const sunFactor = Number(sunSelect.value);

    billDisplay.textContent = `$${monthlyBill}/mo`;

    // Estimated system size (kW), annual savings, 25-year savings, and CO2 reduction
    const estimatedKw = ((monthlyBill / 32) * (1 / sunFactor)).toFixed(1);
    const annualSavings = Math.round(monthlyBill * 12 * 0.86 * sunFactor);
    const twentyFiveYear = Math.round(annualSavings * 25 * 1.15);
    const co2Tons = (estimatedKw * 1.45).toFixed(1);

    systemSizeEl.textContent = `${estimatedKw} kW`;
    annualSavingsEl.textContent = `$${annualSavings.toLocaleString()}`;
    twentyFiveYearEl.textContent = `$${twentyFiveYear.toLocaleString()}`;
    co2OffsetEl.textContent = `${co2Tons} tons/yr`;
  }

  if (billInput && sunSelect) {
    billInput.addEventListener("input", updateCalculator);
    sunSelect.addEventListener("change", updateCalculator);
    updateCalculator();
  }

  // Quote Form Handler
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const zip = document.getElementById("zipCode").value.trim();

      formStatus.textContent = `Thanks, ${name}! Your custom solar roof assessment for ZIP ${zip} is ready—our engineer will reach out shortly.`;
      quoteForm.reset();
    });
  }
});
