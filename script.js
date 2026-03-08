document.addEventListener("DOMContentLoaded", loadUsers);

const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const userIdInput = document.getElementById("userId");
const tableBody = document.getElementById("userTableBody");

// CREATE or UPDATE
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let users = getUsers();
    const id = userIdInput.value;

    if (id) {
        // UPDATE
        users = users.map(user =>
            user.id == id ? { id: id, name: nameInput.value, email: emailInput.value } : user
        );
    } else {
        // CREATE
        const newUser = {
            id: Date.now(),
            name: nameInput.value,
            email: emailInput.value
        };
        users.push(newUser);
    }

    localStorage.setItem("users", JSON.stringify(users));
    form.reset();
    userIdInput.value = "";
    loadUsers();
});

// READ
function loadUsers() {
    const users = getUsers();
    tableBody.innerHTML = "";

    users.forEach(user => {
        const row = `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>
                    <button onclick="editUser(${user.id})">Edit</button>
                    <button onclick="deleteUser(${user.id})">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// DELETE
function deleteUser(id) {
    let users = getUsers();
    users = users.filter(user => user.id !== id);
    localStorage.setItem("users", JSON.stringify(users));
    loadUsers();
}

// EDIT (Fill form)
function editUser(id) {
    const users = getUsers();
    const user = users.find(user => user.id === id);

    nameInput.value = user.name;
    emailInput.value = user.email;
    userIdInput.value = user.id;
}

// Helper
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}