document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // HERO SLIDER CODE
  // =========================
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  let currentSlide = 0;
  let autoSlide;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    currentSlide = index;
  }

  function nextSlide() {
    if (!slides.length) return;
    const nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  }

  function prevSlideFunc() {
    if (!slides.length) return;
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  }

  function startAutoSlide() {
    if (!slides.length) return;
    autoSlide = setInterval(nextSlide, 3000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  if (slides.length > 0) {
    showSlide(0);
    startAutoSlide();

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        prevSlideFunc();
        resetAutoSlide();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        resetAutoSlide();
      });
    });
  }

  // =========================
  // LISTING PAGE FILTER CODE
  // =========================
  const priceCheckboxes = document.querySelectorAll(".price-filter");
  const brandCheckboxes = document.querySelectorAll(".brand-filter");
  const products = document.querySelectorAll(".product-card");
  const clearFiltersBtn = document.querySelector(".clear-filters");
  const productCount = document.getElementById("product-count");

  function filterProducts() {
    if (!products.length) return;

    let selectedPrices = [];
    let selectedBrands = [];

    priceCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selectedPrices.push(parseInt(checkbox.value));
      }
    });

    brandCheckboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selectedBrands.push(checkbox.value);
      }
    });

    let visibleCount = 0;

    products.forEach((product) => {
      const productPrice = parseInt(product.dataset.price);
      const productBrand = product.dataset.brand;

      let priceMatch = false;
      let brandMatch = false;

      if (selectedPrices.length === 0) {
        priceMatch = true;
      } else {
        priceMatch = selectedPrices.some((limit) => productPrice <= limit);
      }

      if (selectedBrands.length === 0) {
        brandMatch = true;
      } else {
        brandMatch = selectedBrands.includes(productBrand);
      }

      if (priceMatch && brandMatch) {
        product.style.display = "block";
        visibleCount++;
      } else {
        product.style.display = "none";
      }
    });

    if (productCount) {
      productCount.textContent = `Showing ${visibleCount} product${visibleCount !== 1 ? "s" : ""}`;
    }
  }

  if (priceCheckboxes.length > 0) {
    priceCheckboxes.forEach((checkbox) => {
      checkbox.addEventListener("change", filterProducts);
    });
  }

  if (brandCheckboxes.length > 0) {
    brandCheckboxes.forEach((checkbox) => {
      checkbox.addEventListener("change", filterProducts);
    });
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      priceCheckboxes.forEach((checkbox) => {
        checkbox.checked = false;
      });

      brandCheckboxes.forEach((checkbox) => {
        checkbox.checked = false;
      });

      filterProducts();
    });
  }

  // =========================
  // CART CODE
  // =========================
  const cartItems = document.querySelectorAll(".cart-item");
  const subtotalEl = document.getElementById("subtotal");
  const grandTotalEl = document.getElementById("grandTotal");

  function updateTotals() {
    if (!cartItems.length || !subtotalEl || !grandTotalEl) return;

    let subtotal = 0;

    cartItems.forEach((item) => {
      if (item.style.display === "none") return;

      const price = Number(item.dataset.price);
      const qtyEl = item.querySelector(".qty-value");
      const totalEl = item.querySelector(".item-total");
      const qty = Number(qtyEl.textContent);

      const total = price * qty;
      totalEl.textContent = `$${total.toFixed(2)}`;
      subtotal += total;
    });

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    grandTotalEl.textContent = `$${subtotal.toFixed(2)}`;
  }

  if (cartItems.length && subtotalEl && grandTotalEl) {
    cartItems.forEach((item) => {
      const minusBtn = item.querySelector(".minus");
      const plusBtn = item.querySelector(".plus");
      const qtyEl = item.querySelector(".qty-value");
      const removeBtn = item.querySelector(".remove-btn");

      if (plusBtn) {
        plusBtn.addEventListener("click", () => {
          qtyEl.textContent = String(Number(qtyEl.textContent) + 1);
          updateTotals();
        });
      }

      if (minusBtn) {
        minusBtn.addEventListener("click", () => {
          const current = Number(qtyEl.textContent);
          if (current > 1) {
            qtyEl.textContent = String(current - 1);
            updateTotals();
          }
        });
      }

      if (removeBtn) {
        removeBtn.addEventListener("click", () => {
          item.style.display = "none";
          updateTotals();
        });
      }
    });

    updateTotals();
  }

});