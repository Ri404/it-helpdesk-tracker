const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");
const ticketsTableBody = document.getElementById("ticketsTableBody");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("ticketModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");
const ticketForm = document.getElementById("ticketForm");
const resetDemoBtn = document.getElementById("resetDemoBtn");

function getPriorityBadge(priority) {
  const styles = {
    "عاجلة": "bg-rose-500/15 text-rose-300 border-rose-500/30",
    "عالية": "bg-orange-500/15 text-orange-300 border-orange-500/30",
    "متوسطة": "bg-amber-500/15 text-amber-300 border-amber-500/30",
    "منخفضة": "bg-slate-700/50 text-slate-300 border-slate-600"
  };
  return `<span class="px-2.5 py-1 text-xs rounded-full border ${styles[priority] || styles["متوسطة"]}">${priority}</span>`;
}

function getStatusBadge(status) {
  const styles = {
    "مفتوحة": "bg-amber-500/15 text-amber-300 border-amber-500/30",
    "قيد المعالجة": "bg-sky-500/15 text-sky-300 border-sky-500/30",
    "محلولة": "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
  };
  return `<span class="px-2.5 py-1 text-xs rounded-full border ${styles[status] || styles["مفتوحة"]}">${status}</span>`;
}

function formatNow() {
  const now = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function renderStats(tickets) {
  document.getElementById("statTotal").textContent = tickets.length;
  document.getElementById("statOpen").textContent = tickets.filter(t => t.status === "مفتوحة").length;
  document.getElementById("statProgress").textContent = tickets.filter(t => t.status === "قيد المعالجة").length;
  document.getElementById("statResolved").textContent = tickets.filter(t => t.status === "محلولة").length;
}

function renderTickets() {
  try {
    const allTickets = typeof getTickets === "function" ? getTickets() : [];
    renderStats(allTickets);

    const query = (searchInput?.value || "").trim().toLowerCase();
    const statusVal = statusFilter?.value || "all";
    const priorityVal = priorityFilter?.value || "all";

    const filtered = allTickets.filter(ticket => {
      const matchesQuery =
        !query ||
        String(ticket.id || "").toLowerCase().includes(query) ||
        String(ticket.title || "").toLowerCase().includes(query) ||
        String(ticket.requester || "").toLowerCase().includes(query) ||
        String(ticket.department || "").toLowerCase().includes(query);

      const matchesStatus = statusVal === "all" || ticket.status === statusVal;
      const matchesPriority = priorityVal === "all" || ticket.priority === priorityVal;
      return matchesQuery && matchesStatus && matchesPriority;
    });

    ticketsTableBody.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    filtered.forEach(ticket => {
      const row = document.createElement("tr");
      row.className = "hover:bg-slate-800/40 transition";
      row.innerHTML = `
        <td class="py-3 px-4 font-mono text-xs text-sky-400">${ticket.id}</td>
        <td class="py-3 px-4 font-medium text-white">${ticket.title}</td>
        <td class="py-3 px-4 text-slate-300">${ticket.department}</td>
        <td class="py-3 px-4 text-slate-300">${ticket.requester}</td>
        <td class="py-3 px-4">${getPriorityBadge(ticket.priority)}</td>
        <td class="py-3 px-4">${getStatusBadge(ticket.status)}</td>
        <td class="py-3 px-4 text-xs text-slate-400 whitespace-nowrap">${ticket.createdAt}</td>
        <td class="py-3 px-4">
          <a href="ticket.html?id=${encodeURIComponent(ticket.id)}"
            class="inline-block px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700">
            فتح التفاصيل
          </a>
        </td>
      `;
      ticketsTableBody.appendChild(row);
    });
  } catch (err) {
    console.error("فشل عرض التذاكر:", err);
  }
}

function toggleModal(show) {
  modal?.classList.toggle("hidden", !show);
}

openModalBtn?.addEventListener("click", () => toggleModal(true));
closeModalBtn?.addEventListener("click", () => toggleModal(false));
cancelModalBtn?.addEventListener("click", () => toggleModal(false));
modal?.addEventListener("click", e => {
  if (e.target === modal) toggleModal(false);
});

ticketForm?.addEventListener("submit", e => {
  e.preventDefault();
  const tickets = getTickets();
  const nowStr = formatNow();

  const newTicket = {
    id: generateTicketId(tickets),
    title: document.getElementById("titleInput").value.trim(),
    department: document.getElementById("departmentInput").value,
    requester: "المستخدم الحالي",
    priority: document.getElementById("priorityInput").value,
    status: "مفتوحة",
    createdAt: nowStr,
    description: document.getElementById("descriptionInput").value.trim(),
    logs: [
      {
        date: nowStr,
        author: "النظام",
        note: "تم إنشاء التذكرة وإضافتها إلى قائمة الانتظار."
      }
    ]
  };

  tickets.unshift(newTicket);
  saveTickets(tickets);
  ticketForm.reset();
  toggleModal(false);
  renderTickets();
});

resetDemoBtn?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderTickets();
});

searchInput?.addEventListener("input", renderTickets);
statusFilter?.addEventListener("change", renderTickets);
priorityFilter?.addEventListener("change", renderTickets);

renderTickets();