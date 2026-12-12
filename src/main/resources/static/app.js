const API_URL = "/api/employees";
const form = document.getElementById("employeeForm");
const message = document.getElementById("message");

function showMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("error", isError);
}

function resetForm() {
    form.reset();
    document.getElementById("employeeId").value = "";
    document.getElementById("formTitle").textContent = "Add an employee";
    document.getElementById("saveButton").textContent = "Add employee";
    document.getElementById("cancelButton").classList.add("hidden");
}

async function loadEmployees() {
    const tbody = document.getElementById("employeeList");
    tbody.innerHTML = "<tr><td colspan='5'>Loading...</td></tr>";

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Could not load employees");
        const employees = await response.json();
        tbody.innerHTML = "";

        if (employees.length === 0) {
            tbody.innerHTML = "<tr><td colspan='5'>No employees found. Add the first employee above.</td></tr>";
            return;
        }

        employees.forEach(employee => {
            const row = document.createElement("tr");
            [employee.id, employee.name, employee.email, employee.department].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement("td");
            const wrapper = document.createElement("div");
            wrapper.className = "row-actions";

            const edit = document.createElement("button");
            edit.textContent = "Edit";
            edit.className = "secondary";
            edit.addEventListener("click", () => beginEdit(employee));

            const remove = document.createElement("button");
            remove.textContent = "Delete";
            remove.className = "delete";
            remove.addEventListener("click", () => deleteEmployee(employee.id));

            wrapper.append(edit, remove);
            actions.appendChild(wrapper);
            row.appendChild(actions);
            tbody.appendChild(row);
        });
    } catch (error) {
        tbody.innerHTML = "<tr><td colspan='5'>Unable to load employees. Check that the API and database are running.</td></tr>";
        showMessage(error.message, true);
    }
}

function beginEdit(employee) {
    document.getElementById("employeeId").value = employee.id;
    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("formTitle").textContent = "Update employee";
    document.getElementById("saveButton").textContent = "Save changes";
    document.getElementById("cancelButton").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    const id = document.getElementById("employeeId").value;
    const employee = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim()
    };

    try {
        const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        });
        const result = response.status === 204 ? null : await response.json();
        if (!response.ok) throw new Error(result?.detail || result?.message || "Request failed");

        showMessage(id ? "Employee updated successfully." : "Employee added successfully.");
        resetForm();
        await loadEmployees();
    } catch (error) {
        showMessage(error.message, true);
    }
});

async function deleteEmployee(id) {
    if (!window.confirm("Delete this employee?")) return;
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!response.ok) throw new Error("Could not delete employee");
        showMessage("Employee deleted successfully.");
        await loadEmployees();
    } catch (error) {
        showMessage(error.message, true);
    }
}

document.getElementById("cancelButton").addEventListener("click", resetForm);
document.getElementById("refreshButton").addEventListener("click", loadEmployees);
loadEmployees();
