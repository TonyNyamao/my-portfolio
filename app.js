let selectedCellText = "";

function init() {
  const phaseTabs = document.getElementById("phaseTabs");
  const sidebarModules = document.getElementById("sidebarModules");

  if (!window.courses || !window.notebooks) {
    showAlert("Required data files are missing.");
    return;
  }

  window.courses.forEach((phase, index) => {
    const tab = document.createElement("button");
    tab.className = "phase-tab" + (index === 0 ? " active" : "");
    tab.textContent = phase.label;
    tab.onclick = () => {
      document.querySelectorAll(".phase-tab").forEach((el) => el.classList.remove("active"));
      tab.classList.add("active");
      renderModules(phase.modules);
      if (phase.modules.length > 0) {
        loadNotebook(phase.modules[0].id);
      }
    };
    phaseTabs.appendChild(tab);
  });

  renderModules(window.courses[0].modules);
  loadNotebook(window.courses[0].modules[0].id);

  function renderModules(modules) {
    sidebarModules.innerHTML = "";
    modules.forEach((m, i) => {
      const item = document.createElement("div");
      item.className = "nav-item" + (i === 0 ? " active" : "");
      item.textContent = m.title;
      item.onclick = () => {
        document.querySelectorAll("#sidebarModules .nav-item").forEach((el) => el.classList.remove("active"));
        item.classList.add("active");
        loadNotebook(m.id);
      };
      sidebarModules.appendChild(item);
    });
  }
}

function loadNotebook(id) {
  const nb = window.notebooks[id];
  if (!nb) {
    showAlert("Notebook not found: " + id);
    return;
  }

  document.getElementById("nbTopbar").style.display = "flex";
  document.getElementById("nbTopbarTitle").textContent = nb.title;
  document.getElementById("nbTopbarMeta").textContent = nb.meta;
  document.getElementById("nbPhasePill").textContent = nb.phase;

  const cells = document.getElementById("cells");
  cells.innerHTML = "";

  nb.cells.forEach((cellText) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.innerHTML = "<code></code>";
    cell.querySelector("code").textContent = cellText;
    cell.onclick = () => {
      selectedCellText = cellText;
      document.getElementById("explainText").textContent = "Selected: " + cellText;
    };
    cells.appendChild(cell);
  });

  hideAlert();
}

function runAll() {
  showAlert("Demo mode: cells are static previews (no Python kernel attached).");
}

function explainSelected() {
  if (!selectedCellText) {
    showAlert("Select a cell first, then click Explain.");
    return;
  }

  showAlert("Explanation: This line is part of the ML workflow. It either imports a library, trains a model, or shows output.");
}

function showAlert(text) {
  const alertBox = document.getElementById("nbAlert");
  alertBox.style.display = "block";
  alertBox.textContent = text;
}

function hideAlert() {
  const alertBox = document.getElementById("nbAlert");
  alertBox.style.display = "none";
  alertBox.textContent = "";
}

window.runAll = runAll;
window.explainSelected = explainSelected;
window.loadNotebook = loadNotebook;

document.addEventListener("DOMContentLoaded", init);
