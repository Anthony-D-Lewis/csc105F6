const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const contactForm = document.getElementById("contact-form");
const contactName = document.getElementById("contact-name");
const contactEmail = document.getElementById("contact-email");
const contactMessage = document.getElementById("contact-message");
const contactStatus = document.getElementById("contact-status");

const contactFields = [
  { input: contactName, error: document.getElementById("name-error") },
  { input: contactEmail, error: document.getElementById("email-error") },
  { input: contactMessage, error: document.getElementById("message-error") }
];

let contactFormSubmitted = false;

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const taskItem = document.createElement("li");
  const taskLabel = document.createElement("span");
  taskLabel.className = "task-text";
  taskLabel.textContent = taskText;

  const completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.className = "complete-button";
  completeButton.textContent = "Complete";
  completeButton.addEventListener("click", function () {
    taskItem.classList.toggle("completed");
  });

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    taskItem.remove();
  });

  taskItem.appendChild(taskLabel);
  taskItem.appendChild(completeButton);
  taskItem.appendChild(removeButton);
  taskList.appendChild(taskItem);

  taskInput.value = "";
  taskInput.focus();
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  contactFormSubmitted = true;

  const firstInvalidField = validateContactForm();
  if (firstInvalidField) {
    firstInvalidField.focus();
    contactStatus.textContent = "";
    return;
  }

  contactStatus.textContent = "The form is correct, but message sending is not enabled.";
});

contactForm.addEventListener("input", function () {
  contactStatus.textContent = "";
  if (contactFormSubmitted) {
    validateContactForm();
  }
});

function validateContactForm() {
  const errors = [
    contactName.value.trim() === ""
      ? "Name cannot be blank"
      : !contactName.value.trim().includes(" ")
        ? "Please include first and last name"
        : "",
    contactEmail.value.trim() === ""
      ? "Email cannot be blank"
      : contactEmail.validity.typeMismatch
        ? "Please enter a valid email address"
        : "",
    contactMessage.value.trim() === ""
      ? "Message cannot be blank"
      : contactMessage.value.length > 300
        ? "Message must be 300 characters or fewer"
        : ""
  ];

  contactFields.forEach(function (field, index) {
    field.error.textContent = errors[index];
    field.input.setAttribute("aria-invalid", errors[index] ? "true" : "false");
  });

  const firstInvalidIndex = errors.findIndex(function (error) {
    return error !== "";
  });
  return firstInvalidIndex === -1 ? null : contactFields[firstInvalidIndex].input;
}