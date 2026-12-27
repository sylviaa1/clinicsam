
const appointmentsTable = document.getElementById("appointmentsTable");
const searchInput = document.getElementById("searchAppointment");

function draw(){
    const list=appts(), today=new Date().toLocaleDateString('en-CA');
    appointmentsTable.innerHTML='';
    list.forEach(x=>{
        const tr=appointmentsTable.insertRow();tr.dataset.id=x.id;
        [x.patient,x.doctor,x.date,x.time,x.reason].forEach(v=>tr.insertCell().textContent=v);
        tr.insertCell().innerHTML=`<span class="status ${x.status==='Accepted'?'accepted':x.status==='Pending'?'pending':'rejected'}">${x.status}</span>`;
        tr.insertCell().innerHTML='<button class="accept-btn">Accept</button><button class="reject-btn">Reject</button><button class="reject-btn noshow-btn">No-show</button>';
    });
    totalAppointments.textContent=list.length;
    todayAppointments.textContent=list.filter(x=>x.date===today).length;
    upcomingAppointments.textContent=list.filter(x=>x.date>today).length;
}
const setStatus=(row,s)=>write('appointments',appts().map(x=>x.id==row.dataset.id?{...x,status:s}:x));
draw();
addEventListener('storage',draw);

// Accept, Reject and No-show
appointmentsTable.addEventListener("click", function(event) {

    const row = event.target.closest("tr");
    if (!row) return;

    const status = row.querySelector(".status");

    if (event.target.classList.contains("accept-btn")) {

        setStatus(row,"Accepted");
        status.textContent = "Accepted";
        status.className = "status accepted";

    } else if (event.target.classList.contains("reject-btn") && !event.target.classList.contains("noshow-btn")) {

        setStatus(row,"Rejected");
        status.textContent = "Rejected";
        status.className = "status rejected";

    } else if (event.target.classList.contains("noshow-btn")) {

        const appointment = {
            patient: row.cells[0].textContent.trim(),
            doctor: row.cells[1].textContent.trim(),
            date: row.cells[2].textContent.trim(),
            time: row.cells[3].textContent.trim(),
            reason: row.cells[4].textContent.trim()
        };

        let noShows = JSON.parse(localStorage.getItem("noShows")) || [];

        const alreadyExists = noShows.some(item =>
            item.patient === appointment.patient &&
            item.date === appointment.date &&
            item.time === appointment.time
        );

        if (!alreadyExists) {
            noShows.push(appointment);
            localStorage.setItem("noShows", JSON.stringify(noShows));
        }

        setStatus(row,"No-show");
        status.textContent = "No-show";
        status.className = "status rejected";

        alert("Appointment added to No-show Log!");
    }
});

// Search patients
searchInput.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();
    const rows = appointmentsTable.querySelectorAll("tr");

    rows.forEach(row => {
        const patient = row.cells[0].textContent.toLowerCase();
        row.style.display = patient.includes(searchValue) ? "" : "none";
    });

});
