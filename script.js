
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
        let currentStudent = JSON.parse(
            localStorage.getItem("currentStudent") || "null"
        );

        if (!currentStudent) {
            window.location.href = "login.html";
            return;
        }

        const welcomeMessage = document.getElementById("welcomeMessage");
        const profileName = document.getElementById("profileName");
        const profileEmail = document.getElementById("profileEmail");
        const profileId = document.getElementById("profileId");

        const editProfileButton = document.getElementById("editProfileButton");
        const editProfileSection = document.getElementById("editProfileSection");
        const editProfileForm = document.getElementById("editProfileForm");
        const editName = document.getElementById("editName");
        const editStudentId = document.getElementById("editStudentId");
        const cancelEditButton = document.getElementById("cancelEditButton");
        const profileMessage = document.getElementById("profileMessage");

        // Display student information
        function displayProfile() {
            welcomeMessage.textContent = `Welcome, ${currentStudent.name}!`;
            profileName.textContent = currentStudent.name;
            profileEmail.textContent = currentStudent.email;
            profileId.textContent = currentStudent.studentId;
        }

        displayProfile();

        // Open edit profile form
        editProfileButton.addEventListener("click", () => {
            editName.value = currentStudent.name;
            editStudentId.value = currentStudent.studentId;

            profileMessage.textContent = "";
            editProfileSection.hidden = false;
        });

        // Save updated profile
        editProfileForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const updatedName = editName.value.trim();
            const updatedStudentId = editStudentId.value.trim();

            if (!updatedName || !updatedStudentId) {
                profileMessage.textContent = "Please fill in all fields.";
                profileMessage.style.color = "red";
                return;
            }

            const students = JSON.parse(localStorage.getItem("students") || "[]");

            const studentIndex = students.findIndex(
                student => student.email === currentStudent.email
            );

            if (studentIndex === -1) {
                profileMessage.textContent = "Student account not found.";
                profileMessage.style.color = "red";
                return;
            }

            // Update student information
            students[studentIndex].name = updatedName;
            students[studentIndex].studentId = updatedStudentId;

            currentStudent.name = updatedName;
            currentStudent.studentId = updatedStudentId;

            // Save updated information
            localStorage.setItem("students", JSON.stringify(students));
            localStorage.setItem("currentStudent", JSON.stringify(currentStudent));

            // Refresh dashboard information
            displayProfile();

            profileMessage.textContent = "Profile updated successfully!";
            profileMessage.style.color = "green";

            editProfileSection.hidden = true;
        });

        // Cancel editing
        cancelEditButton.addEventListener("click", () => {
            editProfileSection.hidden = true;
            profileMessage.textContent = "";
        });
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
