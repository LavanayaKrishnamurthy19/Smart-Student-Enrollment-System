const form = document.getElementById("registrationForm");
const message = document.getElementById("message");
const studentList = document.getElementById("studentList");

// Get previously registered students
let students = JSON.parse(localStorage.getItem("students")) || [];

// Display registered students
function displayStudents() {
    studentList.innerHTML = "";

    if (students.length === 0) {
        studentList.innerHTML = "<p>No students registered yet.</p>";
        return;
    }

    students.forEach((student, index) => {
        const card = document.createElement("div");
        card.className = "student-card";

        const details = document.createElement("p");
        details.textContent =
            `Name: ${student.name}
Email: ${student.email}
Phone: ${student.phone}
Date of Birth: ${student.dob}
Gender: ${student.gender}
Address: ${student.address}
Course: ${student.course}
Qualification: ${student.qualification}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Student";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            students.splice(index, 1);
            localStorage.setItem("students", JSON.stringify(students));
            displayStudents();
        });

        card.appendChild(details);
        card.appendChild(deleteButton);
        studentList.appendChild(card);
    });
}

// Register a new student
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        address: document.getElementById("address").value.trim(),
        course: document.getElementById("course").value,
        qualification: document.getElementById("qualification").value
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    message.textContent = "Student registered successfully!";
    message.style.color = "green";

    form.reset();

    displayStudents();
});

// Show saved students when page opens
displayStudents();