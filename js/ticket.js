const params = new URLSearchParams(window.location.search);
const ticketId = params.get("id");

const notFoundBox = document.getElementById("notFoundBox");
const ticketContent = document.getElementById("ticketContent");
const statusSelect = document.getElementById("statusSelect");
const saveStatusBtn = document.getElementById("saveStatusBtn");
const statusFeedback = document.getElementById("statusFeedback");
const noteForm = document.getElementById("noteForm");
const noteInput = document.getElementById("noteInput");

function formatNow() {
  const now = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function renderBadges(ticket) {
  const priorityColors = {
    "عاجلة": "bg-rose-500/15 text-rose-300 border-rose-500/30",
    "عالية": "bg-orange-500/15 text-orange-300 border-orange-500/30",
    "متوسطة": "bg-amber-500/15 text-amber-300 border-amber-500/30",
    "منخفضة": "bg-slate-700/50 text-slate-300 border-slate-600"
  };
  const statusColors = {
    "مفتوحة": "bg-amber-500/15 text-amber-300 border-amber-500/30",
    "قيد المعالجة": "bg-sky-500/15 text-sky-300 border-sky-500/30",
    "محلولة": "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
  };

  document.getElementById("badgesRow").innerHTML = `
    <span class="px-2.5 py-1 text-xs rounded-full border ${statusColors[ticket.status] || ""}">${ticket.status}</span>
    <span class="px-2.5 py-1 text-xs rounded-full border ${priorityColors[ticket.priority] || ""}">أولوية: ${ticket.priority}</span>
  `;
}

function renderLogs(logs) {
  const logsList = document.getElementById("logsList");
  logsList.innerHTML = "";

  if (!logs || logs.length === 0) {
    logsList.innerHTML = `<p class="text-xs text-slate-400">لا توجد ملاحظات مسجلة بعد.</p>`;
    return;
  }

  logs.forEach(entry => {
    const div = document.createElement("div");
    div.className = "bg-slate-950/70 border border-slate-800 rounded-lg p-3 space-y-1";
    div.innerHTML = `
      <div class="flex items-center justify-between text-xs text-slate-400">
        <span class="font-medium text-sky-300">${entry.author}</span>
        <span class="font-mono">${entry.date}</span>
      </div>
      <p class="text-sm text-slate-200">${entry.note}</p>
    `;
    logsList.appendChild(div);
  });
}

function loadTicket() {
  const ticket = getTicketById(ticketId);
  if (!ticket) {
    notFoundBox.classList.remove("hidden");
    return;
  }

  ticketContent.classList.remove("hidden");
  document.getElementById("ticketHeading").textContent = ticket.title;
  document.getElementById("ticketSubheading").textContent = ticket.id;
  document.getElementById("ticketTitle").textContent = ticket.title;
  document.getElementById("ticketDescription").textContent = ticket.description;
  document.getElementById("metaDept").textContent = ticket.department;
  document.getElementById("metaRequester").textContent = ticket.requester;
  document.getElementById("metaCreated").textContent = ticket.createdAt;
  statusSelect.value = ticket.status;

  renderBadges(ticket);
  renderLogs(ticket.logs);
}

saveStatusBtn.addEventListener("click", () => {
  const tickets = getTickets();
  const idx = tickets.findIndex(t => t.id === ticketId);
  if (idx === -1) return;

  const oldStatus = tickets[idx].status;
  const newStatus = statusSelect.value;
  tickets[idx].status = newStatus;

  if (oldStatus !== newStatus) {
    tickets[idx].logs.push({
      date: formatNow(),
      author: "النظام",
      note: `تم تغيير حالة التذكرة من "${oldStatus}" إلى "${newStatus}".`
    });
  }

  saveTickets(tickets);
  loadTicket();
  statusFeedback.classList.remove("hidden");
  setTimeout(() => statusFeedback.classList.add("hidden"), 2500);
});

noteForm.addEventListener("submit", e => {
  e.preventDefault();
  const noteText = noteInput.value.trim();
  if (!noteText) return;

  const tickets = getTickets();
  const idx = tickets.findIndex(t => t.id === ticketId);
  if (idx === -1) return;

  tickets[idx].logs.push({
    date: formatNow(),
    author: "الدعم الفني",
    note: noteText
  });

  saveTickets(tickets);
  noteInput.value = "";
  loadTicket();
});

loadTicket();