const VEHICLES = [
  {
    id: "toyota-prado-0km",
    make: "Toyota",
    model: "Land Cruiser Prado",
    trim: "0KM",
    condition: "0KM New",
    bodyType: "SUV",
    transmission: "Automatic",
    fuel: "Diesel",
    color: "Bronze",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.38_618ffc2b.jpeg",
    isStudioHd: true,
    keywords: ["prado", "land cruiser", "toyota", "0km", "zero km", "suv", "4x4", "brown", "bronze"],
  },
  {
    id: "toyota-v8-gxr-0km",
    make: "Toyota",
    model: "Land Cruiser V8 GXR",
    trim: "0KM",
    condition: "0KM New",
    bodyType: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Pearl White",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.39__2__896a163d.jpeg",
    isStudioHd: true,
    keywords: ["v8", "gxr", "land cruiser", "toyota", "0km", "white", "suv", "4x4"],
  },
  {
    id: "mercedes-ml350",
    make: "Mercedes-Benz",
    model: "ML 350",
    condition: "Showroom Ready",
    bodyType: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Obsidian Black",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.39__1__818d8660.jpeg",
    isStudioHd: true,
    keywords: ["mercedes", "benz", "ml350", "ml 350", "black", "suv", "luxury"],
  },
  {
    id: "toyota-rav4",
    make: "Toyota",
    model: "RAV4",
    condition: "Showroom Ready",
    bodyType: "Crossover",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Silver White",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.39_32be23d4.jpeg",
    isStudioHd: true,
    keywords: ["toyota", "rav4", "rav 4", "crossover", "suv", "white", "silver"],
  },
  {
    id: "hyundai-tucson-0km",
    make: "Hyundai",
    model: "Tucson",
    trim: "0KM",
    condition: "0KM New",
    bodyType: "Crossover",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Polar White",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.40__2__4fc5cda6.jpeg",
    keywords: ["hyundai", "tucson", "0km", "white", "crossover", "suv"],
  },
  {
    id: "mercedes-gle-coupe",
    make: "Mercedes-Benz",
    model: "GLE Coupe",
    condition: "Showroom Ready",
    bodyType: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Polar White",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.40_ebec5c3e.jpeg",
    keywords: ["mercedes", "gle", "coupe", "white", "kia", "picanto", "suv"],
  },
  {
    id: "toyota-corolla-hatchback",
    make: "Toyota",
    model: "Corolla Hatchback",
    condition: "Showroom Ready",
    bodyType: "Hatchback",
    transmission: "Automatic",
    fuel: "Hybrid",
    color: "Olive Bronze",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.41_983b7b8e.jpeg",
    keywords: ["toyota", "corolla", "hatchback", "hybrid", "olive", "compact"],
  },
  {
    id: "toyota-hiace-commuter",
    make: "Toyota",
    model: "HiAce Commuter",
    trim: "0KM",
    condition: "0KM New",
    bodyType: "Van",
    transmission: "Manual",
    fuel: "Diesel",
    color: "White",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.42_5ab9a842.jpeg",
    keywords: ["toyota", "hiace", "van", "commuter", "minibus", "white", "0km"],
  },
  {
    id: "hyundai-creta-red",
    make: "Hyundai",
    model: "Creta Panoramic",
    trim: "0KM",
    condition: "0KM New",
    bodyType: "Crossover",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Crimson Red",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.42__1__23e25ad5.jpeg",
    keywords: ["hyundai", "creta", "red", "sunroof", "crossover", "0km"],
  },
  {
    id: "peugeot-2008",
    make: "Peugeot",
    model: "2008 GT Line",
    condition: "Showroom Ready",
    bodyType: "Crossover",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Two-Tone White",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.40__1__44122033.jpeg",
    keywords: ["peugeot", "2008", "white", "crossover", "compact"],
  },
  {
    id: "mercedes-ml-amg",
    make: "Mercedes-Benz",
    model: "ML Class AMG Grille",
    condition: "Showroom Ready",
    bodyType: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    color: "Jet Black",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.41__2__4ada8c09.jpeg",
    keywords: ["mercedes", "amg", "black", "rav4", "prado", "suv"],
  },
];

const HERO_SPOTLIGHT_IDS = [
  "toyota-prado-0km",
  "toyota-v8-gxr-0km",
  "mercedes-ml350",
  "toyota-rav4",
];

const LOT_PHOTOS = [
  {
    id: "lot-frontage",
    title: "Evening Frontage",
    caption: "Main road display",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.41__1__a20c8e6f.jpeg",
  },
  {
    id: "lot-showroom",
    title: "Showroom Entrance",
    caption: "Compact & luxury arrivals",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.40_ebec5c3e.jpeg",
  },
  {
    id: "lot-yard",
    title: "Inside the Yard",
    caption: "Crossovers & vans",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.40__1__44122033.jpeg",
  },
  {
    id: "lot-row",
    title: "Street-Side Row",
    caption: "Ready for walk-in inspection",
    image: "assets/aistudio/WhatsApp_Image_2026-12-15_at_18.05.39__3__27471d73.jpeg",
  },
];

const spotlightVehicles = HERO_SPOTLIGHT_IDS
  .map((id) => VEHICLES.find((v) => v.id === id))
  .filter(Boolean);

let spotlightIndex = 0;
let spotlightTimer = null;
let isSpotlightPaused = false;
let activeVehicle = null;

const state = {
  query: "",
  make: "All",
  bodyType: "All",
  condition: "All",
  filtersOpen: false,
};

// DOM references
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("vehicle-search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const toggleFiltersBtn = document.getElementById("toggle-filters-btn");
const filterBtnLabel = document.getElementById("filter-btn-label");
const filterDrawer = document.getElementById("search-filter-menu");
const makeSelect = document.getElementById("make-select");
const bodySelect = document.getElementById("body-select");
const conditionSelect = document.getElementById("condition-select");
const filterResetRow = document.getElementById("filter-reset-row");
const drawerResetBtn = document.getElementById("drawer-reset-btn");
const searchCountEl = document.getElementById("search-count");
const totalCountLabel = document.getElementById("total-count-label");

const spotlightWrapper = document.getElementById("spotlight-wrapper");
const spotlightStage = document.getElementById("spotlight-stage");
const spotlightSubtitle = document.getElementById("spotlight-subtitle");
const spotlightTitle = document.getElementById("spotlight-title");
const spotlightInspectBtn = document.getElementById("spotlight-inspect-btn");
const spotlightTabs = document.getElementById("spotlight-tabs");

const vehiclesSection = document.getElementById("vehicles");
const vehiclesGrid = document.getElementById("vehicles-grid");
const emptyState = document.getElementById("empty-state");
const resultsSummary = document.getElementById("results-summary");
const gridClearBtn = document.getElementById("grid-clear-btn");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const lotGrid = document.getElementById("lot-grid");

// Modal DOM
const modalBackdrop = document.getElementById("vehicle-modal");
const modalDialog = document.getElementById("modal-dialog");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalImage = document.getElementById("modal-image");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalTitle = document.getElementById("vehicle-modal-title");
const modalCondition = document.getElementById("modal-condition");
const modalTransmission = document.getElementById("modal-transmission");
const modalFuel = document.getElementById("modal-fuel");
const modalColor = document.getElementById("modal-color");
const inquiryForm = document.getElementById("inquiry-form");
const inquiryName = document.getElementById("inquiry-name");
const inquiryPhone = document.getElementById("inquiry-phone");
const inquirySuccess = document.getElementById("inquiry-success");
const inquirySuccessText = document.getElementById("inquiry-success-text");

function init() {
  totalCountLabel.textContent = VEHICLES.length;
  populateMakeSelect();
  setupSpotlight();
  renderLotPhotos();
  bindEvents();
  render();
}

function populateMakeSelect() {
  const makes = Array.from(new Set(VEHICLES.map((v) => v.make))).sort();
  makes.forEach((make) => {
    const opt = document.createElement("option");
    opt.value = make;
    opt.textContent = make;
    makeSelect.appendChild(opt);
  });
}

function setupSpotlight() {
  if (!spotlightVehicles.length) return;

  spotlightStage.innerHTML = "";
  spotlightTabs.innerHTML = "";

  spotlightVehicles.forEach((vehicle, idx) => {
    const img = document.createElement("img");
    img.src = vehicle.image;
    img.alt = `${vehicle.make} ${vehicle.model}`;
    img.referrerPolicy = "no-referrer";
    if (idx === 0) img.classList.add("active");
    spotlightStage.appendChild(img);

    const tab = document.createElement("button");
    tab.type = "button";
    tab.role = "tab";
    tab.className = `spotlight-tab${idx === 0 ? " active" : ""}`;
    tab.textContent = vehicle.model.replace("Land Cruiser ", "");
    tab.setAttribute("aria-selected", String(idx === 0));
    tab.addEventListener("click", () => {
      spotlightIndex = idx;
      updateSpotlightUI();
    });
    spotlightTabs.appendChild(tab);
  });

  updateSpotlightUI();
  startSpotlightTimer();
}

function updateSpotlightUI() {
  const current = spotlightVehicles[spotlightIndex];
  if (!current) return;

  const imgs = spotlightStage.querySelectorAll("img");
  imgs.forEach((img, idx) => {
    img.classList.toggle("active", idx === spotlightIndex);
    img.setAttribute("aria-hidden", String(idx !== spotlightIndex));
  });

  const tabs = spotlightTabs.querySelectorAll("button");
  tabs.forEach((tab, idx) => {
    tab.classList.toggle("active", idx === spotlightIndex);
    tab.setAttribute("aria-selected", String(idx === spotlightIndex));
  });

  spotlightSubtitle.textContent = `${current.make} · ${current.condition}`;
  spotlightTitle.textContent = current.model;
}

function startSpotlightTimer() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || spotlightVehicles.length <= 1) return;

  if (spotlightTimer) clearInterval(spotlightTimer);
  spotlightTimer = setInterval(() => {
    if (!isSpotlightPaused) {
      spotlightIndex = (spotlightIndex + 1) % spotlightVehicles.length;
      updateSpotlightUI();
    }
  }, 3800);
}

function getFilteredVehicles() {
  const normalized = state.query.trim().toLowerCase();
  return VEHICLES.filter((v) => {
    if (state.make !== "All" && v.make !== state.make) return false;
    if (state.bodyType !== "All" && v.bodyType !== state.bodyType) return false;
    if (state.condition !== "All" && v.condition !== state.condition) return false;

    if (!normalized) return true;

    const haystack = [
      v.make,
      v.model,
      v.trim || "",
      v.condition,
      v.bodyType,
      v.fuel,
      v.color,
      ...(v.keywords || []),
    ]
      .join(" ")
      .toLowerCase();

    return normalized.split(/\s+/).every((term) => haystack.includes(term));
  });
}

function render() {
  const filtered = getFilteredVehicles();
  const activeFilterCount =
    (state.make !== "All" ? 1 : 0) +
    (state.bodyType !== "All" ? 1 : 0) +
    (state.condition !== "All" ? 1 : 0);
  const isFiltered = state.query.trim() !== "" || activeFilterCount > 0;

  searchCountEl.textContent = filtered.length;
  clearSearchBtn.classList.toggle("hidden", state.query === "");
  filterBtnLabel.textContent = activeFilterCount > 0 ? `Filters (${activeFilterCount})` : "Filters";
  toggleFiltersBtn.classList.toggle("active", state.filtersOpen || activeFilterCount > 0);
  filterResetRow.classList.toggle("hidden", !isFiltered);
  gridClearBtn.classList.toggle("hidden", !isFiltered);

  const noun = filtered.length === 1 ? "vehicle" : "vehicles";
  resultsSummary.textContent = isFiltered
    ? `${filtered.length} ${noun} of ${VEHICLES.length}`
    : `${filtered.length} ${noun}`;

  vehiclesGrid.innerHTML = "";
  if (filtered.length === 0) {
    vehiclesGrid.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }

  vehiclesGrid.classList.remove("hidden");
  emptyState.classList.add("hidden");

  filtered.forEach((vehicle) => {
    const card = document.createElement("article");
    card.className = "vehicle-card";

    const isZeroKm = vehicle.condition === "0KM New";
    card.innerHTML = `
      <button type="button" class="vehicle-card-btn">
        <div class="vehicle-thumb">
          <img
            src="${vehicle.image}"
            alt="${vehicle.make} ${vehicle.model} in ${vehicle.color}"
            referrerpolicy="no-referrer"
            class="${vehicle.isStudioHd ? "studio-hd" : ""}"
          />
        </div>
        <div class="vehicle-card-body">
          <div>
            <p class="vehicle-meta-line">
              <span>${vehicle.make}</span>
              <span aria-hidden="true"> · </span>
              <span class="${isZeroKm ? "badge-0km" : ""}">${vehicle.condition}</span>
            </p>
            <h3 class="vehicle-model">${vehicle.model}</h3>
          </div>
          <div class="vehicle-card-footer">
            <span class="vehicle-specs-line">${vehicle.transmission} · ${vehicle.fuel} · ${vehicle.color}</span>
            <svg class="icon-md card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </div>
        </div>
      </button>
    `;

    const imgEl = card.querySelector("img");
    imgEl.addEventListener("error", () => {
      const thumb = card.querySelector(".vehicle-thumb");
      thumb.innerHTML = `
        <div class="thumb-fallback">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <path d="M9 17h6" />
            <circle cx="17" cy="17" r="2" />
          </svg>
          <span>${vehicle.make} ${vehicle.model}</span>
        </div>
      `;
    });

    card.querySelector("button").addEventListener("click", () => openModal(vehicle));
    vehiclesGrid.appendChild(card);
  });
}

function renderLotPhotos() {
  lotGrid.innerHTML = LOT_PHOTOS.map(
    (photo) => `
      <figure class="lot-card">
        <div class="lot-thumb">
          <img src="${photo.image}" alt="${photo.title}" referrerpolicy="no-referrer" />
        </div>
        <figcaption class="lot-caption">
          <p class="lot-title">${photo.title}</p>
          <p class="lot-sub">${photo.caption}</p>
        </figcaption>
      </figure>
    `
  ).join("");
}

function resetFilters() {
  state.query = "";
  state.make = "All";
  state.bodyType = "All";
  state.condition = "All";
  searchInput.value = "";
  makeSelect.value = "All";
  bodySelect.value = "All";
  conditionSelect.value = "All";
  render();
}

function openModal(vehicle) {
  activeVehicle = vehicle;
  modalImage.src = vehicle.image;
  modalImage.alt = `${vehicle.make} ${vehicle.model}`;
  modalImage.className = vehicle.isStudioHd ? "studio-hd" : "";

  modalEyebrow.textContent = `${vehicle.make} · ${vehicle.condition} · ${vehicle.bodyType}`;
  modalTitle.textContent = `${vehicle.make} ${vehicle.model}`;
  modalCondition.textContent = vehicle.condition;
  modalTransmission.textContent = vehicle.transmission;
  modalFuel.textContent = vehicle.fuel;
  modalColor.textContent = vehicle.color;

  inquiryForm.reset();
  inquiryForm.classList.remove("hidden");
  inquirySuccess.classList.add("hidden");

  modalBackdrop.classList.remove("hidden");
  modalCloseBtn.focus();
}

function closeModal() {
  activeVehicle = null;
  modalBackdrop.classList.add("hidden");
}

function bindEvents() {
  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    render();
    searchInput.focus();
  });

  toggleFiltersBtn.addEventListener("click", () => {
    state.filtersOpen = !state.filtersOpen;
    filterDrawer.classList.toggle("hidden", !state.filtersOpen);
    toggleFiltersBtn.setAttribute("aria-expanded", String(state.filtersOpen));
    render();
  });

  makeSelect.addEventListener("change", (e) => {
    state.make = e.target.value;
    render();
  });

  bodySelect.addEventListener("change", (e) => {
    state.bodyType = e.target.value;
    render();
  });

  conditionSelect.addEventListener("change", (e) => {
    state.condition = e.target.value;
    render();
  });

  drawerResetBtn.addEventListener("click", resetFilters);
  gridClearBtn.addEventListener("click", resetFilters);
  emptyResetBtn.addEventListener("click", resetFilters);

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    vehiclesSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  spotlightWrapper.addEventListener("mouseenter", () => {
    isSpotlightPaused = true;
  });
  spotlightWrapper.addEventListener("mouseleave", () => {
    isSpotlightPaused = false;
  });

  spotlightInspectBtn.addEventListener("click", () => {
    const current = spotlightVehicles[spotlightIndex];
    if (current) openModal(current);
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  modalDialog.addEventListener("click", (e) => e.stopPropagation());

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeVehicle) {
      closeModal();
    }
  });

  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = inquiryName.value.trim();
    const phone = inquiryPhone.value.trim();
    if (!name || !phone || !activeVehicle) return;

    inquiryForm.classList.add("hidden");
    inquirySuccessText.textContent = `Viewing request noted for ${activeVehicle.make} ${activeVehicle.model}. We will call ${phone}.`;
    inquirySuccess.classList.remove("hidden");
  });
}

init();