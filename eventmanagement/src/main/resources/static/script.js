const API_URL = "http://localhost:8081/products";

const form = document.getElementById("eventForm");
const eventTable = document.getElementById("eventTableBody");
const eventIdInput = document.getElementById("eventId");
const eventNameInput = document.getElementById("eventName");
const eventDateInput = document.getElementById("eventDate");

// Load events on startup
window.onload = fetchEvents;

// Submit form
form.addEventListener("submit", function (e) {
    e.preventDefault();

    // ✅ Validation (IMPORTANT FIX)
    if (eventNameInput.value.trim() === "") {
        alert("Event name is required");
        return;
    }

    if (!eventDateInput.value) {
        alert("Please select a valid date (YYYY-MM-DD)");
        return;
    }

    const eventData = {
        eventName: eventNameInput.value,
        eventDate: eventDateInput.value
    };

    const eventId = eventIdInput.value;

    if (eventId) {
        // UPDATE
        fetch(`${API_URL}/${eventId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(eventData)
        }).then(resetAndReload);
    } else {
        // CREATE
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(eventData)
        }).then(resetAndReload);
    }
});

// Fetch all events
function fetchEvents() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            eventTable.innerHTML = "";
            data.forEach(event => {
                eventTable.innerHTML += `
                    <tr>
                        <td>${event.id}</td>
                        <td>${event.eventName}</td>
                        <td>${event.eventDate}</td>
                        <td>
                            <button class="action-btn edit-btn"
                                onclick="editEvent(${event.id}, '${event.eventName}', '${event.eventDate}')">
                                Edit
                            </button>
                            <button class="action-btn delete-btn"
                                onclick="deleteEvent(${event.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Edit
function editEvent(id, name, date) {
    eventIdInput.value = id;
    eventNameInput.value = name;
    eventDateInput.value = date;
}

// Delete
function deleteEvent(id) {
    if (confirm("Are you sure you want to delete this event?")) {
        fetch(`${API_URL}/${id}`, { method: "DELETE" })
            .then(fetchEvents);
    }
}

// Reset
function resetAndReload() {
    form.reset();
    eventIdInput.value = "";
    fetchEvents();
}
