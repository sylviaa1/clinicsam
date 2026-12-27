
const noShowTable = document.getElementById("noShowTable");
const searchNoShow = document.getElementById("searchNoShow");

const totalNoShows = document.getElementById("totalNoShows");
const todayNoShows = document.getElementById("todayNoShows");
const repeatedNoShows = document.getElementById("repeatedNoShows");

// Get saved appointments
const noShows = JSON.parse(localStorage.getItem("noShows")) || [];

// Display appointments
function displayNoShows(data) {

    noShowTable.innerHTML = "";

    data.forEach(appointment => {

        const row = document.createElement("tr");

        const values = [
            appointment.patient,
            appointment.doctor,
            appointment.date,
            appointment.time,
            appointment.reason,
            "No-show"
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");

            if (index === 5) {
                const status = document.createElement("span");
                status.className = "status rejected";
                status.textContent = value;
                cell.appendChild(status);
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        noShowTable.appendChild(row);
    });

    if (data.length === 0) {
        noShowTable.innerHTML =
            '<tr><td colspan="6">No no-show records found.</td></tr>';
    }
}

// Update statistics
function updateStatistics() {

    const today = new Date().toISOString().split("T")[0];

    totalNoShows.textContent = noShows.length;

    todayNoShows.textContent = noShows.filter(item =>
        item.date === today
    ).length;

    const patientCounts = {};

    noShows.forEach(item => {
        patientCounts[item.patient] =
            (patientCounts[item.patient] || 0) + 1;
    });

    repeatedNoShows.textContent =
        Object.values(patientCounts).filter(count => count > 1).length;
}

// Search
searchNoShow.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filtered = noShows.filter(item =>
        item.patient.toLowerCase().includes(searchValue)
    );

    displayNoShows(filtered);
});

displayNoShows(noShows);
updateStatistics();

