"use strict";
const addTaskBtn = document.getElementById("add-task-btn");
const taskModal = document.getElementById("task-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelTaskBtn = document.getElementById("cancel-task-btn");
const taskForm = document.getElementById("task-form");
const taskDescription = document.getElementById("task-description");
const charCount = document.getElementById("char-count");
// ==============================
// OPEN MODAL
// ==============================
function openTaskModal() {
    taskModal.classList.remove("hidden");
    taskModal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
}
// ==============================
// CLOSE MODAL
// ==============================
function closeTaskModal() {
    taskModal.classList.add("hidden");
    taskModal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
}
// ==============================
// ADD TASK BUTTON
// ==============================
addTaskBtn.addEventListener("click", () => {
    openTaskModal();
});
// ==============================
// CLOSE BUTTON
// ==============================
closeModalBtn.addEventListener("click", () => {
    closeTaskModal();
});
// ==============================
// CANCEL BUTTON
// ==============================
cancelTaskBtn.addEventListener("click", () => {
    closeTaskModal();
});
// ==============================
// CLOSE WHEN CLICK OUTSIDE
// ==============================
taskModal.addEventListener("click", (event) => {
    if (event.target === taskModal) {
        closeTaskModal();
    }
});
// ==============================
// ESCAPE KEY
// ==============================
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeTaskModal();
    }
});
// ==============================
// CHARACTER COUNTER
// ==============================
taskDescription.addEventListener("input", () => {
    charCount.textContent =
        taskDescription.value.length.toString();
});
// ==============================
// SUBMIT FORM
// ==============================
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("task-title").value;
    const priority = document.getElementById("task-priority").value;
    const dueDate = document.getElementById("task-date").value;
    const description = taskDescription.value;
    const task = {
        title,
        priority,
        dueDate,
        description
    };
    console.log("New Task:", task);
    // بعدين هنا هنضيف الـ task للـ Kanban
    // addTaskToBoard(task);
    taskForm.reset();
    charCount.textContent = "0";
    closeTaskModal();
});
