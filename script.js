
document.addEventListener("DOMContentLoaded", () => {

    // Student registration
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("fullName").value.trim();
            const email = document.getElementById("registerEmail").value.trim().toLowerCase();
            const studentId = document.getElementById("studentId").value.trim();
            const password = document.getElementById("registerPassword").value;
            const message = document.getElementById("registerMessage");

            const students = JSON.parse(localStorage.getItem("students") || "[]");

            if (students.some(student => student.email === email)) {
                message.textContent = "This email is already registered.";
                message.style.color = "red";
                return;
            }

            students.push({ name, email, studentId, password });

            localStorage.setItem("students", JSON.stringify(students));

            message.textContent = "Registration successful! You can now log in.";
            message.style.color = "green";
            registerForm.reset();
        });
    }

    // Student login
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;
            const message = document.getElementById("loginMessage");

            const students = JSON.parse(localStorage.getItem("students") || "[]");

            const student = students.find(
                item => item.email === email && item.password === password
            );

            if (!student) {
                message.textContent = "Invalid email or password.";
                message.style.color = "red";
                return;
            }

            localStorage.setItem("currentStudent", JSON.stringify(student));
            window.location.href = "dashboard.html";
        });
    }

    // Student dashboard
    if (window.location.pathname.endsWith("dashboard.html")) {
        const currentStudent = JSON.parse(
            localStorage.getItem("currentStudent") || "null"
        );

        if (!currentStudent) {
            window.location.href = "login.html";
            return;
        }

        document.getElementById("welcomeMessage").textContent =
            `Welcome, ${currentStudent.name}!`;

        document.getElementById("profileName").textContent = currentStudent.name;
        document.getElementById("profileEmail").textContent = currentStudent.email;
        document.getElementById("profileId").textContent = currentStudent.studentId;
    }

    // Logout
    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", () => {
            localStorage.removeItem("currentStudent");
            window.location.href = "login.html";
        });
    }
});
