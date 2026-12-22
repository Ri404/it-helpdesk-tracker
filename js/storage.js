const STORAGE_KEY = "it_helpdesk_tickets_v1";

function getTickets() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("خطأ في قراءة البيانات المحفوظة:", e);
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TICKETS));
  return [...DEFAULT_TICKETS];
}

function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

function getTicketById(id) {
  const tickets = getTickets();
  return tickets.find(t => t.id === id);
}

function generateTicketId(tickets) {
  const maxNum = tickets.reduce((max, t) => {
    const num = parseInt(t.id.replace("INC-", ""), 10);
    return isNaN(num) ? max : Math.max(max, num);
  }, 1000);
  return `INC-${maxNum + 1}`;
}