let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

displayAssignments(assignments);
updateFilter();

function addAssignment() {

    const title = document.getElementById("title").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const dueDate = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (title === "" || subject === "" || dueDate === "") {
        alert("Please fill all fields!");
        return;
    }

    assignments.push({
        title: title,
        subject: subject,
        dueDate: dueDate,
        status: status
    });

    saveData();

    document.getElementById("title").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("status").value = "Pending";

    updateFilter();
    displayAssignments(assignments);
}

function displayAssignments(data) {

    const table = document.getElementById("assignmentList");
    table.innerHTML = "";

    let submitted = 0;
    let pending = 0;
    let late = 0;

    data.forEach((item, index) => {

        if (item.status === "Submitted") submitted++;
        if (item.status === "Pending") pending++;
        if (item.status === "Late") late++;

        table.innerHTML += `
        <tr>
            <td>${item.title}</td>
            <td>${item.subject}</td>
            <td>${formatDate(item.dueDate)}</td>
            <td>${item.status}</td>
            <td>
                <button onclick="deleteAssignment(${index})">Delete</button>
            </td>
        </tr>
        `;
    });

    document.getElementById("submittedCount").textContent = submitted;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("lateCount").textContent = late;
}

function formatDate(date) {
    if (!date) return "-";

    const d = new Date(date);

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}/${month}/${year}`;
}

function deleteAssignment(index) {

    if (confirm("Delete this assignment?")) {

        assignments.splice(index, 1);

        saveData();
        updateFilter();
        displayAssignments(assignments);
    }
}

function updateFilter() {

    const filter = document.getElementById("filter");

    const subjects = [...new Set(assignments.map(item => item.subject))];

    filter.innerHTML = `<option value="All">All Subjects</option>`;

    subjects.forEach(subject => {

        filter.innerHTML += `<option value="${subject}">${subject}</option>`;

    });

}

function filterAssignments() {

    const value = document.getElementById("filter").value;

    if (value === "All") {
        displayAssignments(assignments);
    } else {
        const filtered = assignments.filter(item => item.subject === value);
        displayAssignments(filtered);
    }

}

function saveData() {
    localStorage.setItem("assignments", JSON.stringify(assignments));
}