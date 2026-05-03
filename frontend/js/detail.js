

"use strict";


const spinner       = document.getElementById("spinner");
const errorMsg      = document.getElementById("errorMsg");
const errorText     = document.getElementById("errorText");
const detailContent = document.getElementById("detailContent");


function showEl(el) { el.classList.remove("hidden"); }
function hideEl(el) { el.classList.add("hidden"); }

function formatPrice(price) {
  if (price === null || price === undefined) return null;
  return "$" + Number(price).toLocaleString("en-US", { minimumFractionDigits: 0 });
}

function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


function getSlugFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("slug") || "";
}


async function loadServiceDetail() {
  const slug = getSlugFromURL();

  if (!slug) {
    errorText.textContent = "No service specified.";
    hideEl(spinner);
    showEl(errorMsg);
    return;
  }

  try {
    const res  = await fetch(`${CONFIG.API_BASE_URL}/services/${encodeURIComponent(slug)}`);
    const json = await res.json();

    if (!res.ok || !json.success) {
      errorText.textContent = json.message || "Service not found.";
      hideEl(spinner);
      showEl(errorMsg);
      return;
    }

    renderDetail(json.data);

  } catch (err) {
    console.error("Fetch error:", err);
    errorText.textContent = "Cannot connect to the server. Make sure the backend is running.";
    hideEl(spinner);
    showEl(errorMsg);
  }
}


function renderDetail(s) {
  
  document.title = `${s.title} — NexusDev`;

  const priceFormatted = formatPrice(s.price);
  const createdDate    = s.created_at
    ? new Date(s.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "";

  detailContent.innerHTML = `
    <!-- Breadcrumb -->
    <nav class="breadcrumb">
      <a href="services.html">Services</a>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="9 18 15 12 9 6"/>
      </svg>
      <span>${escapeHtml(s.title)}</span>
    </nav>

    <!-- Hero Row -->
    <div class="detail-hero">
      <!-- Image -->
      <div class="detail-hero-img">
        <img src="${escapeHtml(s.image_url)}"
             alt="${escapeHtml(s.title)}"
             onerror="this.src='https://via.placeholder.com/600x400/111118/7c3aed?text=No+Image'" />
        <span class="cat-badge">${escapeHtml(s.category)}</span>
      </div>

      <!-- Info -->
      <div class="detail-info">
        <span class="detail-tag">${escapeHtml(s.category)} Service</span>
        <h1 class="detail-title">${escapeHtml(s.title)}</h1>
        <p class="detail-short">${escapeHtml(s.short_description)}</p>

        <!-- Price Card -->
        <div class="price-card">
          <div>
            <div class="price-label">Starting Price</div>
            <div class="price-value">${priceFormatted ? priceFormatted : "Custom"}</div>
            ${priceFormatted ? `<div class="price-note">per project · flexible plans available</div>` : `<div class="price-note">Contact us for a custom quote</div>`}
          </div>
          ${createdDate ? `<div style="text-align:right;">
            <div class="price-label">Added On</div>
            <div style="font-size:.85rem;color:var(--text-muted);">${createdDate}</div>
          </div>` : ""}
        </div>

        <!-- CTA Buttons -->
        <div class="cta-buttons">
          <a href="mailto:contact@nexusdev.com?subject=Order: ${encodeURIComponent(s.title)}" class="btn-primary">
            Order Now
          </a>
          <a href="mailto:contact@nexusdev.com?subject=Enquiry: ${encodeURIComponent(s.title)}" class="btn-secondary">
            Contact Us
          </a>
        </div>
      </div>
    </div>

    <!-- Full Description -->
    <div class="detail-body">
      <h2 class="section-heading">About This Service</h2>
      <div class="full-desc">${s.full_description}</div>
    </div>

    <!-- Back Link -->
    <a href="services.html" class="back-link">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
      Back to all services
    </a>
  `;

  hideEl(spinner);
  showEl(detailContent);
}


loadServiceDetail();