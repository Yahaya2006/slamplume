import { saveSubmission, getSubmission } from "./storage.js";
import { showError } from "./messages.js";

const form = document.getElementById("joinForm");
const formMessage = document.getElementById("formMessage");
const successMessage = document.getElementById("successMessage");
const successText = document.getElementById("successText");
const lastSubmission = document.getElementById("savedSubmission");
const newResponseButton = document.getElementById("resetBtn");
const interestError = document.getElementById("interestError");

// returns a list with the values of the checked interests
function getSelectedInterests() {
    const checked = document.querySelectorAll("input[name='interests']:checked");
    const interests = [];

    checked.forEach((checkbox) => {
        interests.push(checkbox.value);
    });

    return interests;
}

// returns an error message, or an empty text if everything is fine
function validateForm(data) {
    if (data.firstName === "" || data.lastName === "" || data.email === "") {
        return "Please fill in your name and your email.";
    }

    if (!data.email.includes("@")) {
        return "Please type a valid email address.";
    }

    if (data.age === "" || data.experience === "") {
        return "Please choose your age group and your experience level.";
    }

    if (data.interests.length === 0) {
        return "Please select at least one interest.";
    }

    return "";
}

// adds one line like "Name: Aminata" in the container
function addLine(container, label, value) {
    const line = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;
    line.append(strong, value);
    container.appendChild(line);
}

// shows the last submission saved in localStorage
function showLastSubmission() {
    const data = getSubmission();

    lastSubmission.replaceChildren();

    if (data === null) {
        lastSubmission.textContent = "No previous submission found.";
        return;
    }

    addLine(lastSubmission, "Name", `${data.firstName} ${data.lastName}`);
    addLine(lastSubmission, "Email", data.email);
    addLine(lastSubmission, "Age group", data.age);
    addLine(lastSubmission, "Experience", data.experience);
    addLine(lastSubmission, "Interests", data.interests.join(", "));
    addLine(lastSubmission, "Message", data.message || "None");
    addLine(lastSubmission, "Date", data.date);
}

// runs when the form is sent
function handleSubmit(event) {
    event.preventDefault();

    const data = {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim(),
        age: document.getElementById("age").value,
        experience: document.getElementById("experience").value,
        interests: getSelectedInterests(),
        message: document.getElementById("message").value.trim(),
        date: new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        })
    };

    const error = validateForm(data);

    if (error !== "") {
        if (data.interests.length === 0 && interestError) {
            interestError.hidden = false;
        } else if (interestError) {
            interestError.hidden = true;
        }

        if (formMessage) {
            showError(formMessage, error);
        }
        return;
    }

    if (formMessage) {
        formMessage.textContent = "";
    }
    if (interestError) {
        interestError.hidden = true;
    }
    saveSubmission(data);
    showLastSubmission();

    form.hidden = true;
    successText.textContent = `Thank you, ${data.firstName}. We saved your interest on this device.`;
    successMessage.hidden = false;
}

// lets the visitor fill the form again
function resetForm() {
    form.reset();
    form.hidden = false;
    successMessage.hidden = true;
    if (formMessage) {
        formMessage.textContent = "";
    }
    if (interestError) {
        interestError.hidden = true;
    }
}

form.addEventListener("submit", handleSubmit);
newResponseButton.addEventListener("click", resetForm);

showLastSubmission();