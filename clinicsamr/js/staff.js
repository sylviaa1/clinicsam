
const searchStaff = document.getElementById("searchStaff");
const staffTable = document.getElementById("staffTable");

searchStaff.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const rows = staffTable.querySelectorAll("tr");

    rows.forEach(row => {

        const staffInformation = row.textContent.toLowerCase();

        row.style.display = staffInformation.includes(searchValue)
            ? ""
            : "none";

    });

});
