// LẤY THAM CHIẾU (DOM)
const yearLabel = document.getElementById("year-label");
const monthLabel = document.getElementById("month-label");
const calendarGrid = document.getElementById("calendar-grid");

// TÊN THÁNG
const monthNames = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

// NGÀY HÔM NAY
let today = new Date();
let currentYear = today.getFullYear();
let currentMonth = today.getMonth() + 1; // 1..12

const STORAGE_KEY = "highlightedDays";

// --- localStorage helpers ---
function loadHighlighted(year, month) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  const key = `${year}-${month}`;
  return saved[key] || [];
}

function saveHighlighted(year, month, highlightedDays) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  const key = `${year}-${month}`;
  saved[key] = highlightedDays;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

// --- render calendar ---
function renderCalendar(year, month) {
  calendarGrid.innerHTML = ""; // reset grid

  const firstDay = new Date(year, month-1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();

  // padding
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.classList.add("empty-cell");
    calendarGrid.appendChild(empty);
  }

  // load highlighted days
  let highlighted = loadHighlighted(year, month);

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    cell.classList.add("calendar-cell");
    cell.textContent = d;

    // hôm nay
    if (
      year === today.getFullYear() &&
      month === today.getMonth() + 1 &&
      d === today.getDate()
    ) {
      cell.classList.add("today");
    }

    // nếu đã highlight
    if (highlighted.includes(d)) {
      cell.classList.add("today");
    }

    // toggle highlight khi click
    cell.addEventListener("click", () => {
      if (cell.classList.contains("today")) {
        cell.classList.remove("today");
        highlighted = highlighted.filter(day => day !== d);
      } else {
        cell.classList.add("today");
        highlighted.push(d);
      }
      saveHighlighted(year, month, highlighted);
    });

    calendarGrid.appendChild(cell);
  }
}

// --- update labels ---
function updateLabels() {
  yearLabel.textContent = currentYear;
  monthLabel.textContent = monthNames[currentMonth - 1];
  renderCalendar(currentYear, currentMonth);
}

// --- buttons ---
document.getElementById("year-up").onclick = () => { currentYear++; updateLabels(); };
document.getElementById("year-down").onclick = () => { currentYear--; updateLabels(); };

document.getElementById("month-up").onclick = () => {
  currentMonth++;
  if (currentMonth > 12) { currentMonth = 1; currentYear++; }
  updateLabels();
};
document.getElementById("month-down").onclick = () => {
  currentMonth--;
  if (currentMonth < 1) { currentMonth = 12; currentYear--; }
  updateLabels();
};

// --- init ---
updateLabels();
