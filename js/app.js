

// =====================================
// 1. CALENDAR
// =====================================

const calendarHeader = document.querySelector(".calendar-header h3");
const calendarGrid = document.querySelector(".calendar-grid");

const prevButton = document.querySelector(
    ".calendar-header span:first-child"
);

const nextButton = document.querySelector(
    ".calendar-header span:last-child"
);

if (calendarHeader && calendarGrid && prevButton && nextButton) {

    let currentDate = new Date(2026, 11, 1);

    function displayCalendar() {

        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const firstDay = new Date(year, month, 1).getDay();
        const lastDate = new Date(year, month + 1, 0).getDate();
        const previousLastDate = new Date(year, month, 0).getDate();

        const monthName = currentDate.toLocaleString("en-US", {
            month: "long"
        });

        calendarHeader.textContent = `${monthName} ${year}`;

        calendarGrid.innerHTML = "";

        // Days of the week
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        days.forEach(day => {

            const span = document.createElement("span");

            span.textContent = day;

            calendarGrid.appendChild(span);

        });

        // Previous month's days
        for (let i = firstDay - 1; i >= 0; i--) {

            const span = document.createElement("span");

            span.textContent = previousLastDate - i;

            span.classList.add("other-month");

            calendarGrid.appendChild(span);

        }

        // Current month's days
        for (let day = 1; day <= lastDate; day++) {

            const span = document.createElement("span");

            span.textContent = day;

            span.addEventListener("click", function () {

                document.querySelectorAll(".calendar-grid .selected")
                    .forEach(item => item.classList.remove("selected"));

                span.classList.add("selected");

                alert(`You selected ${day} ${monthName} ${year}`);

            });

            calendarGrid.appendChild(span);

        }

        // Next month's days
        const totalCells = calendarGrid.children.length;

        const remainingCells = 42 - totalCells;

        for (let i = 1; i <= remainingCells; i++) {

            const span = document.createElement("span");

            span.textContent = i;

            span.classList.add("other-month");

            calendarGrid.appendChild(span);

        }

    }

    // Previous month
    prevButton.addEventListener("click", function () {

        currentDate.setMonth(currentDate.getMonth() - 1);

        displayCalendar();

    });

    // Next month
    nextButton.addEventListener("click", function () {

        currentDate.setMonth(currentDate.getMonth() + 1);

        displayCalendar();

    });

    displayCalendar();

}


// =====================================
// 2. SIDEBAR MENU
// =====================================

const menuButton = document.querySelector(".menu-btn");

const sidebar = document.querySelector(".sidebar");

if (menuButton && sidebar) {

    menuButton.addEventListener("click", function () {

        sidebar.classList.toggle("active");

    });

}


// =====================================
// 3. LOGOUT BUTTON
// =====================================

const logoutButton = document.querySelector(".logout");

if (logoutButton) {

    logoutButton.addEventListener("click", function () {

        if (confirm("Are you sure you want to logout?")) logout();

    });

}


// =====================================
// 4. NAVIGATION LINKS
// =====================================

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        this.classList.add("active");

        if (window.innerWidth <= 768 && sidebar) {

            sidebar.classList.remove("active");

        }

    });

});


// =====================================
// 5. STATISTICS CARDS
// =====================================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", function () {

        const title = this.querySelector("h3");

        if (title) {

            alert("You clicked: " + title.textContent);

        }

    });

});


// =====================================
// 6. CURRENT DATE
// =====================================

const dateElement = document.querySelector(".date");

if (dateElement) {

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("en-US", {

        weekday: "long",

        year: "numeric",

        month: "long",

        day: "numeric"

    });

}
