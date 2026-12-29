const form = document.getElementById("admissionForm");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;
    const message = document.getElementById("message");

    try {
        const response = await fetch("/apply", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, course })
        });

        const result = await response.json();

        message.textContent = response.ok
            ? result.message
            : result.error;

        message.style.color = response.ok ? "green" : "red";

        if (response.ok) {
            form.reset();
        }

    } catch (error) {
        message.textContent = "Server connection failed!";
    }
});

async function checkStatus() {
    const studentId = document.getElementById("studentId").value;
    const statusMessage = document.getElementById("statusMessage");

    if (!studentId) {
        statusMessage.textContent = "Enter Application ID";
        return;
    }

    try {
        const response = await fetch(`/status/${studentId}`);
        const result = await response.json();

        if (response.ok) {
            statusMessage.textContent =
                `Name: ${result.name}, Course: ${result.course}, Status: ${result.status}`;
        } else {
            statusMessage.textContent = "Student Not Found";
        }
    } catch (error) {
        statusMessage.textContent = "Server connection failed!";
    }
}
async function loadDashboard() {
    try {
        const response = await fetch("/students");
        const students = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const total = students.length;

        const pending = students.filter(
            student => student.status === "Pending"
        ).length;

        const approved = students.filter(
            student => student.status === "Approved"
        ).length;

        document.getElementById("totalCount").textContent = total;
        document.getElementById("pendingCount").textContent = pending;
        document.getElementById("approvedCount").textContent = approved;

    } catch (error) {
        alert("Dashboard loading failed!");
        console.error(error);
    }
}
window.addEventListener("load",loadDashboard);
async function loadStudents() {
    try {
        const response = await fetch("/students");
        const students = await response.json();

        const table = document.getElementById("studentTable");

        table.innerHTML = "";

        students.forEach(student => {
            const row = document.createElement("tr");

            row.innerHTML = `
    <td>${student.id}</td>
    <td>${student.name}</td>
    <td>${student.course}</td>
    <td>${student.status}</td>
    <td>
        <button onclick="updateStatus(${student.id}, 'Approved')">
            Approve
        </button>
        <button onclick="updateStatus(${student.id}, 'Rejected')">
            Reject
        </button>
    </td>
`;
            table.appendChild(row);
        });

    } catch (error) {
        console.error("Unable to load students:", error);
    }
}
window.addEventListener("load",loadStudents)
async function updateStatus(studentId, newStatus) {
    try {
        const response = await fetch(`/update/${studentId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status: newStatus })
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message);
            loadStudents();
            loadDashboard();
        } else {
            alert(result.error);
        }

    } catch (error) {
        alert("Status update failed!");
    }
}