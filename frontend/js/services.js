

"use strict";


let currentPage     = 1;
let currentCategory = "";
let currentSearch   = "";
let searchTimer     = null;


const spinner        = document.getElementById("spinner");
const errorMsg       = document.getElementById("errorMsg");
const errorText      = document.getElementById("errorText");
const servicesGrid   = document.getElementById("servicesGrid");
const noResults      = document.getElementById("noResults");
const paginationEl   = document.getElementById("pagination");
const searchInput    = document.getElementById("searchInput");
const categoryBtns   = document.querySelectorAll(".cat-btn");


function showEl(el)  { el.classList.remove("hidden"); }
function hideEl(el)  { el.classList.add("hidden"); }

function showSpinner() {
  showEl(spinner);
  hideEl(servicesGrid);
  hideEl(errorMsg);
  hideEl(noResults);
  hideEl(paginationEl);
}

function showError(msg) {
  errorText.textContent = msg || "Could not load services. Please try again.";
  hideEl(spinner);
  showEl(errorMsg);
}

function formatPrice(price) {
  if (price === null || price === undefined) return "Contact Us";
  return "$" + Number(price).toLocaleString("en-US", { minimumFractionDigits: 0 });
}


async function loadServices() {
  showSpinner();

  const params = new URLSearchParams();
  params.set("page",  currentPage);
  params.set("limit", CONFIG.DEFAULT_LIMIT);
  if (currentCategory) params.set("category", currentCategory);
  if (currentSearch)   params.set("search",   currentSearch);

  const url = `${CONFIG.API_BASE_URL}/services?${params.toString()}`;

  try {
    const res  = await fetch(url);
    const json = await res.json();

    if (!res.ok || !json.success) {
      showError(json.message || "Failed to load services.");
      return;
    }

    renderGrid(json.data);
    renderPagination(json.meta);

  } catch (err) {
    console.error("Fetch error:", err);
    showError("Cannot connect to the server. Make sure the backend is running.");
  } finally {
    hideEl(spinner);
  }
}


function renderGrid(services) {
  if (!services || services.length === 0) {
    showEl(noResults);
    hideEl(servicesGrid);
    return;
  }

  hideEl(noResults);
  servicesGrid.innerHTML = services.map((s, i) => `
    <article class="service-card" style="animation-delay:${i * 60}ms"
             onclick="goToDetail('${escapeHtml(s.slug)}')">
      <div class="card-img-wrap">
        <img src="${escapeHtml(s.image_url)}"
             alt="${escapeHtml(s.title)}"
             loading="lazy"
             onerror="this.src='https://via.placeholder.com/600x400/111118/7c3aed?text=No+Image'" />
        <span class="card-category-badge">${escapeHtml(s.category)}</span>
      </div>
      <div class="card-body">
        <h2 class="card-title">${escapeHtml(s.title)}</h2>
        <p class="card-desc">${escapeHtml(s.short_description)}</p>
      </div>
      <div class="card-footer">
        <div class="card-price">
          ${s.price ? `${formatPrice(s.price)} <span>/ project</span>` : `<span>Contact for pricing</span>`}
        </div>
        <button class="btn-view" onclick="event.stopPropagation(); goToDetail('${escapeHtml(s.slug)}')">
          View Details →
        </button>
      </div>
    </article>
  `).join("");

  showEl(servicesGrid);
}


function renderPagination(meta) {
  if (!meta || meta.total_pages <= 1) {
    hideEl(paginationEl);
    return;
  }

  const { page, total_pages } = meta;
  let html = "";

  
  html += `<button class="page-btn" onclick="goToPage(${page - 1})" ${page === 1 ? "disabled" : ""}>← Prev</button>`;

  
  const start = Math.max(1, page - 2);
  const end   = Math.min(total_pages, page + 2);
  for (let p = start; p <= end; p++) {
    html += `<button class="page-btn ${p === page ? "active" : ""}" onclick="goToPage(${p})">${p}</button>`;
  }

  
  html += `<button class="page-btn" onclick="goToPage(${page + 1})" ${page === total_pages ? "disabled" : ""}>Next →</button>`;

  paginationEl.innerHTML = html;
  showEl(paginationEl);
}


function goToPage(page) {
  currentPage = page;
  window.scrollTo({ top: 0, behavior: "smooth" });
  loadServices();
}

function goToDetail(slug) {
  window.location.href = `service-detail.html?slug=${encodeURIComponent(slug)}`;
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




categoryBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.cat;
    currentPage     = 1;
    loadServices();
  });
});


searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    currentSearch = searchInput.value.trim();
    currentPage   = 1;
    loadServices();
  }, 400);
});


loadServices();