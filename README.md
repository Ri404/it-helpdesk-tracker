# IT Helpdesk & Incident Tracker

A modular front-end web application for tracking IT support tickets and incident workflows, built with **HTML**, **Tailwind CSS**, **Vanilla JavaScript**, and **`localStorage`**.

🔗 **Live Demo:** [View IT Helpdesk & Incident Tracker](https://ri404.github.io/it-helpdesk-tracker/)

## Key Features
- **Dashboard Overview (`index.html`):** Summary counters for Total, Open, In Progress, and Resolved tickets.
- **Search & Filtering:** Instant search by ticket ID, title, department, or requester, plus status and priority filters.
- **Rapid Ticket Creation Modal:** Pre-populated `datalist` suggestions for common issues, `select` menus for departments and priority, and an automatic "Current User" requester placeholder.
- **Ticket Details & Audit Log (`ticket.html`):** Full incident view, status updates, and chronological technician notes.
- **Persistence & Demo Reset:** Automatic `localStorage` saving with a one-click reset to default sample tickets.

## How to Run Locally

1. Clone or download the repository to your local machine.
2. Open the project folder in **Visual Studio Code**.
3. Launch `index.html` using **Live Server** (or any static local web server).

## Notes

- All data is persisted client-side in `localStorage` for demonstration purposes without requiring a backend server.

## Screenshots

### Dashboard view
![Overview Dashboard](assets/dashboard.png)

### Existing Ticket Details
![Ticket Details & Logs](assets/existing-ticket-details.png) 

### new ticket addition
![New Ticket Modal](assets/new-ticket-modal.png)

### new ticket Details
![new ticket Details](assets/new-ticket-details.png)


## Project Structure
```text
    it-helpdesk-tracker/
├── assets/
│   ├── dashboard.png
│   ├── existing-ticket-details.png
│   ├── new-ticket-details.png
│   └── new-ticket-modal.png
├── css/
│   └── custom.css
├── js/
│   ├── data.js
│   ├── index.js
│   ├── storage.js
│   └── ticket.js
├── index.html
├── README.md
└── ticket.html
```
