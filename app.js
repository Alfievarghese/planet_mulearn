// ==========================================================================
// ORBITA TELEMETRY ENGINE
// Interactive logic, sorting, filtering, and CSS-based planet visualizer
// ==========================================================================

const planets = [
  {
    id: 1,
    name: "Mercury",
    type: "terrestrial",
    distance: 0.39,
    diameter: 4879,
    moons: 0,
    temp: 167,
    features: ["Heavy Cratering", "Thin Exosphere", "Iron Core"],
    description: "The closest planet to the Sun, Mercury is a heavily cratered, airless world experiencing extreme temperature fluctuations from day to night.",
    rings: false,
    color: "radial-gradient(circle at 30% 30%, #a5a6a9 0%, #68696c 60%, #303133 100%)",
    glow: "rgba(165, 166, 169, 0.3)",
    composition: [
      { gas: "Oxygen", percent: 42.0 },
      { gas: "Sodium", percent: 29.0 },
      { gas: "Hydrogen / Others", percent: 29.0 }
    ]
  },
  {
    id: 2,
    name: "Venus",
    type: "terrestrial",
    distance: 0.72,
    diameter: 12104,
    moons: 0,
    temp: 464,
    features: ["Greenhouse Effect", "Acid Rain", "Retrograde Rotation"],
    description: "Venus has a crushing atmosphere of carbon dioxide and clouds of sulfuric acid, trapping heat in a runaway greenhouse effect that makes it the hottest planet.",
    rings: false,
    color: "radial-gradient(circle at 30% 30%, #dfb672 0%, #a67c37 60%, #543b11 100%)",
    glow: "rgba(223, 182, 114, 0.4)",
    composition: [
      { gas: "Carbon Dioxide", percent: 96.5 },
      { gas: "Nitrogen", percent: 3.5 },
      { gas: "Sulfur Dioxide / Others", percent: 0.1 }
    ]
  },
  {
    id: 3,
    name: "Earth",
    type: "terrestrial",
    distance: 1.00,
    diameter: 12742,
    moons: 1,
    temp: 15,
    features: ["Liquid Water", "Habitable Zone", "Plate Tectonics"],
    description: "Our home planet is the only known celestial body in the universe hosting liquid surface water and a vibrant, diverse biosphere supported by a nitrogen-oxygen atmosphere.",
    rings: false,
    color: "radial-gradient(circle at 30% 30%, #3b82f6 0%, #1d4ed8 45%, #0f172a 100%)",
    glow: "rgba(59, 130, 246, 0.5)",
    composition: [
      { gas: "Nitrogen", percent: 78.1 },
      { gas: "Oxygen", percent: 20.9 },
      { gas: "Argon / Carbon Dioxide", percent: 1.0 }
    ]
  },
  {
    id: 4,
    name: "Mars",
    type: "terrestrial",
    distance: 1.52,
    diameter: 6779,
    moons: 2,
    temp: -65,
    features: ["Olympus Mons", "Rust Sand", "Polar Ice Caps"],
    description: "A cold, dry desert world with a thin carbon dioxide atmosphere, Mars shows clear signs of ancient liquid water and holds the solar system's tallest volcano.",
    rings: false,
    color: "radial-gradient(circle at 30% 30%, #e05a47 0%, #9c3c30 60%, #4c1109 100%)",
    glow: "rgba(224, 90, 71, 0.4)",
    composition: [
      { gas: "Carbon Dioxide", percent: 95.3 },
      { gas: "Nitrogen", percent: 2.7 },
      { gas: "Argon / Water Vapor", percent: 2.0 }
    ]
  },
  {
    id: 5,
    name: "Jupiter",
    type: "gas-giant",
    distance: 5.20,
    diameter: 139820,
    moons: 95,
    temp: -110,
    features: ["Great Red Spot", "Metallic Core", "Powerful Magnetosphere"],
    description: "The largest planet in the solar system, Jupiter is a massive gas giant covered in shifting ammonia cloud bands and dominated by an ancient storm twice the size of Earth.",
    rings: false,
    color: "radial-gradient(circle at 30% 30%, #e8d7bb 0%, #b89874 50%, #4d3a24 100%)",
    glow: "rgba(232, 215, 187, 0.3)",
    composition: [
      { gas: "Hydrogen", percent: 89.8 },
      { gas: "Helium", percent: 10.2 },
      { gas: "Methane / Ammonia", percent: 0.1 }
    ]
  },
  {
    id: 6,
    name: "Saturn",
    type: "gas-giant",
    distance: 9.58,
    diameter: 116460,
    moons: 146,
    temp: -140,
    features: ["Extensive Ring System", "Low Density", "Enceladus Geysers"],
    description: "Famous for its expansive, highly reflective ice ring system, Saturn is a gas giant with a density lower than water and a family of diverse moons.",
    rings: true,
    ringColor: "rgba(234, 210, 172, 0.45)",
    color: "radial-gradient(circle at 30% 30%, #f4e3cd 0%, #c8aa84 60%, #5d482d 100%)",
    glow: "rgba(244, 227, 205, 0.3)",
    composition: [
      { gas: "Hydrogen", percent: 96.3 },
      { gas: "Helium", percent: 3.25 },
      { gas: "Methane / Ethane", percent: 0.45 }
    ]
  },
  {
    id: 7,
    name: "Uranus",
    type: "ice-giant",
    distance: 19.22,
    diameter: 50724,
    moons: 28,
    temp: -195,
    features: ["Extreme Axial Tilt", "Cyan Haze", "Vertical Rings"],
    description: "An ice giant with a blue-green hue from atmospheric methane, Uranus rotates on its side at an extreme 98-degree tilt, likely due to a massive ancient collision.",
    rings: true,
    ringColor: "rgba(165, 230, 240, 0.2)",
    color: "radial-gradient(circle at 30% 30%, #a5f3fc 0%, #4b9cc9 60%, #1e3a5f 100%)",
    glow: "rgba(165, 243, 252, 0.4)",
    composition: [
      { gas: "Hydrogen", percent: 82.5 },
      { gas: "Helium", percent: 15.2 },
      { gas: "Methane", percent: 2.3 }
    ]
  },
  {
    id: 8,
    name: "Neptune",
    type: "ice-giant",
    distance: 30.05,
    diameter: 49244,
    moons: 16,
    temp: -200,
    features: ["Supersonic Winds", "Triton Moon", "Deep Blue Atmosphere"],
    description: "The most distant major planet in the solar system, Neptune is a wind-swept ice giant with supersonic storm currents and a deep ocean of icy materials.",
    rings: true,
    ringColor: "rgba(80, 140, 255, 0.15)",
    color: "radial-gradient(circle at 30% 30%, #38bdf8 0%, #1d4ed8 60%, #1e1b4b 100%)",
    glow: "rgba(56, 189, 248, 0.4)",
    composition: [
      { gas: "Hydrogen", percent: 80.0 },
      { gas: "Helium", percent: 19.0 },
      { gas: "Methane", percent: 1.0 }
    ]
  },
  {
    id: 9,
    name: "Pluto",
    type: "dwarf",
    distance: 39.48,
    diameter: 2376,
    moons: 5,
    temp: -225,
    features: ["Nitrogen Glaciers", "Charon Binary System", "Kuiper Belt Orbit"],
    description: "Reclassified as a dwarf planet in 2006, Pluto is an icy, complex world featuring high nitrogen glaciers, rugged water-ice peaks, and a massive binary partner Charon.",
    rings: false,
    color: "radial-gradient(circle at 30% 30%, #d4bda8 0%, #967d67 60%, #403225 100%)",
    glow: "rgba(212, 189, 168, 0.3)",
    composition: [
      { gas: "Nitrogen", percent: 99.0 },
      { gas: "Methane", percent: 0.5 },
      { gas: "Carbon Monoxide", percent: 0.5 }
    ]
  }
];

// App State
let state = {
  searchQuery: "",
  filterType: "all",
  sortKey: "id",
  sortDir: "asc",
  selectedPlanetId: null
};

// DOM References
const searchInput = document.getElementById("planet-search");
const tableBody = document.getElementById("table-body");
const countTotal = document.getElementById("count-total");
const noResults = document.getElementById("no-results");
const filterButtons = document.querySelectorAll(".tab-btn");
const tableHeaders = document.querySelectorAll(".telemetry-table th.sortable");

// Visualizer DOM References
const vizPlanetName = document.getElementById("viz-planet-name");
const vizSphere = document.getElementById("viz-sphere");
const vizRings = document.getElementById("viz-rings");
const vizClass = document.getElementById("viz-class");
const vizDiameter = document.getElementById("viz-diameter");
const vizTemp = document.getElementById("viz-temp");
const vizMoons = document.getElementById("viz-moons");
const vizCompositionTotal = document.getElementById("viz-composition-total");
const vizCompositionBars = document.getElementById("viz-composition-bars");
const vizDescription = document.getElementById("viz-description");
const solarWindSpeed = document.getElementById("solar-wind-speed");

// Initial Setup
document.addEventListener("DOMContentLoaded", () => {
  renderTable();
  setupEventListeners();
  startSolarWindTelemetry();
  
  // Set initial visualizer state to solar system
  resetVisualizer();
});

// Setup Events
function setupEventListeners() {
  // Search Input
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value.toLowerCase().trim();
    renderTable();
  });

  // Filter Buttons
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filterType = btn.dataset.filter;
      renderTable();
    });
  });

  // Table Headers (Sorting)
  tableHeaders.forEach(th => {
    th.addEventListener("click", () => {
      const targetSort = th.dataset.sort;
      
      if (state.sortKey === targetSort) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = targetSort;
        state.sortDir = "asc";
      }

      // Update Header classes
      tableHeaders.forEach(h => {
        h.classList.remove("active");
        h.removeAttribute("data-dir");
      });
      th.classList.add("active");
      th.setAttribute("data-dir", state.sortDir);

      renderTable();
    });
  });

  // Keyboard shortcut to focus search
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });
}

// Generate the Planet Mini-Avatar SVGs dynamically
function generatePlanetSVG(planet) {
  let colors = [];
  if (planet.type === "terrestrial") {
    colors = ["#ffb800", "#ff5500"];
    if (planet.name === "Earth") colors = ["#3b82f6", "#1d4ed8"];
    if (planet.name === "Mars") colors = ["#ef4444", "#991b1b"];
    if (planet.name === "Mercury") colors = ["#9ca3af", "#4b5563"];
  } else if (planet.type === "gas-giant") {
    colors = ["#f59e0b", "#d97706"];
    if (planet.name === "Saturn") colors = ["#fef08a", "#ca8a04"];
  } else if (planet.type === "ice-giant") {
    colors = ["#06b6d4", "#0891b2"];
    if (planet.name === "Neptune") colors = ["#2563eb", "#1d4ed8"];
  } else {
    colors = ["#6b7280", "#374151"]; // Dwarf
  }

  return `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="planet-avatar-svg">
      <defs>
        <radialGradient id="grad-${planet.id}" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${colors[0]}" />
          <stop offset="100%" stop-color="${colors[1]}" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="9" fill="url(#grad-${planet.id})" />
      ${planet.rings ? `<ellipse cx="12" cy="12" rx="11" ry="3.5" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" transform="rotate(-15 12 12)"/>` : ''}
    </svg>
  `;
}

// Table Rendering Engine
function renderTable() {
  // Filter Dataset
  let filtered = planets.filter(planet => {
    const matchesSearch = 
      planet.name.toLowerCase().includes(state.searchQuery) ||
      planet.features.some(f => f.toLowerCase().includes(state.searchQuery)) ||
      planet.description.toLowerCase().includes(state.searchQuery);
    
    const matchesFilter = state.filterType === "all" || planet.type === state.filterType;
    
    return matchesSearch && matchesFilter;
  });

  // Sort Dataset
  filtered.sort((a, b) => {
    let valA = a[state.sortKey];
    let valB = b[state.sortKey];

    if (state.sortKey === "name") {
      return state.sortDir === "asc" 
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    }

    return state.sortDir === "asc" ? valA - valB : valB - valA;
  });

  // Render rows
  tableBody.innerHTML = "";
  if (filtered.length === 0) {
    noResults.classList.remove("hidden");
  } else {
    noResults.classList.add("hidden");
    
    filtered.forEach(planet => {
      const tr = document.createElement("tr");
      if (state.selectedPlanetId === planet.id) {
        tr.classList.add("selected-row");
      }

      const badgeClass = `badge badge-${planet.type}`;
      const badgeText = planet.type === "gas-giant" ? "GAS GIANT" : planet.type === "ice-giant" ? "ICE GIANT" : planet.type.toUpperCase();

      tr.innerHTML = `
        <td>#0${planet.id}</td>
        <td>
          <div class="planet-name-cell">
            <div class="planet-avatar-container">${generatePlanetSVG(planet)}</div>
            <div>
              <span>${planet.name}</span>
              <span class="${badgeClass}">${badgeText}</span>
            </div>
          </div>
        </td>
        <td class="mono-telemetry">${planet.distance.toFixed(2)} AU</td>
        <td class="mono-telemetry">${planet.diameter.toLocaleString()} km</td>
        <td class="mono-telemetry">${planet.moons}</td>
        <td class="mono-telemetry" style="color: ${planet.temp > 0 ? 'var(--accent-amber)' : 'var(--accent-cyan)'}">${planet.temp} °C</td>
        <td>
          <div class="features-list">
            ${planet.features.map(f => `<span class="feature-tag">${f}</span>`).join("")}
          </div>
        </td>
      `;

      // Click row -> Select Target
      tr.addEventListener("click", () => {
        selectPlanet(planet.id);
      });

      tableBody.appendChild(tr);
    });
  }

  // Update Total Badge count
  countTotal.innerText = filtered.length;
}

// Select planet target
function selectPlanet(planetId) {
  state.selectedPlanetId = planetId;
  
  // Highlight selected row in Table
  const rows = tableBody.querySelectorAll("tr");
  const filtered = planets.filter(planet => {
    const matchesSearch = 
      planet.name.toLowerCase().includes(state.searchQuery) ||
      planet.features.some(f => f.toLowerCase().includes(state.searchQuery));
    const matchesFilter = state.filterType === "all" || planet.type === state.filterType;
    return matchesSearch && matchesFilter;
  });
  
  // Re-render table to ensure row styling is correct
  renderTable();

  // Load Planet into target visualizer
  const planet = planets.find(p => p.id === planetId);
  if (planet) {
    updateVisualizer(planet);
  }
}

// Reset visualizer to standard Solar System display
function resetVisualizer() {
  state.selectedPlanetId = null;
  vizPlanetName.innerText = "SOLAR SYSTEM";
  vizClass.innerText = "G-type Star System";
  vizDiameter.innerText = "1,392,700 km (Sun)";
  vizTemp.innerText = "5500 °C";
  vizMoons.innerText = "8 Planets + Dwarfs";
  vizDescription.innerText = "The planetary console is operational. Hover or select a target planet in the database telemetry list to scan atmospheric configuration, orbital characteristics, and structures.";
  
  // Reset sphere to glowing yellow Sun
  vizSphere.style.background = "radial-gradient(circle at 35% 35%, #ffea80 0%, #ff8800 60%, #cc3300 100%)";
  vizSphere.style.boxShadow = "inset -10px -10px 30px rgba(0, 0, 0, 0.8), inset 15px 15px 25px rgba(255, 255, 255, 0.35), 0 0 50px rgba(255, 136, 0, 0.4)";
  vizRings.style.display = "none";
  
  // Render Solar System compositions (General Solar System breakdown)
  const systemComp = [
    { gas: "Hydrogen", percent: 73.4 },
    { gas: "Helium", percent: 24.8 },
    { gas: "Oxygen / Others", percent: 1.8 }
  ];
  renderComposition(systemComp);
}

// Update Visualizer Card Details
function updateVisualizer(planet) {
  // Animating transition
  vizSphere.style.transform = "scale(0.85)";
  vizSphere.style.opacity = "0.7";
  
  setTimeout(() => {
    vizPlanetName.innerText = planet.name.toUpperCase();
    
    const formattedType = planet.type === "gas-giant" ? "Gas Giant" : planet.type === "ice-giant" ? "Ice Giant" : planet.type.charAt(0).toUpperCase() + planet.type.slice(1);
    vizClass.innerText = `${formattedType} Class`;
    
    vizDiameter.innerText = `${planet.diameter.toLocaleString()} km`;
    vizTemp.innerText = `${planet.temp} °C`;
    vizMoons.innerText = `${planet.moons} Moons`;
    vizDescription.innerText = planet.description;
    
    // Set sphere color & shadows
    vizSphere.style.background = planet.color;
    vizSphere.style.boxShadow = `
      inset -15px -15px 35px rgba(0, 0, 0, 0.9), 
      inset 10px 10px 25px rgba(255, 255, 255, 0.2), 
      0 0 40px ${planet.glow}
    `;

    // Handle Rings
    if (planet.rings) {
      vizRings.style.display = "block";
      vizRings.style.border = `14px double ${planet.ringColor || 'rgba(255,255,255,0.25)'}`;
    } else {
      vizRings.style.display = "none";
    }

    renderComposition(planet.composition);
    
    // Animate scale back
    vizSphere.style.transform = "scale(1)";
    vizSphere.style.opacity = "1";
  }, 250);
}

// Composition Bars Rendering
function renderComposition(compData) {
  vizCompositionTotal.innerText = "100%";
  
  let fillColors = ["var(--accent-cyan)", "var(--accent-purple)", "var(--accent-amber)"];
  
  vizCompositionBars.innerHTML = compData.map((item, index) => `
    <div class="comp-bar-item">
      <div class="comp-bar-meta">
        <span>${item.gas}</span>
        <span>${item.percent.toFixed(2)}%</span>
      </div>
      <div class="comp-bar-track">
        <div class="comp-bar-fill" style="width: ${item.percent}%; background: ${fillColors[index] || 'var(--text-muted)'};"></div>
      </div>
    </div>
  `).join("");
}

// Dynamic Header Telemetry Effect
function startSolarWindTelemetry() {
  setInterval(() => {
    // Fluctuates wind speed slightly to look live
    const speed = 400 + Math.floor(Math.random() * 55);
    solarWindSpeed.innerText = `${speed} km/s`;
  }, 3000);
}
