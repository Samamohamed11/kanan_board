document.addEventListener("DOMContentLoaded", () => {


  const addTaskBtn = document.getElementById(
    "add-task-btn"
  ) as HTMLButtonElement | null;

  const modalOverlay = document.getElementById(
    "modal-overlay"
  ) as HTMLDivElement | null;

  const closeModalBtn = document.getElementById(
    "close-modal-btn"
  ) as HTMLButtonElement | null;

  const cancelBtn = document.getElementById(
    "cancel-btn"
  ) as HTMLButtonElement | null;

  const taskForm = document.getElementById(
    "task-form"
  ) as HTMLFormElement | null;

  const taskDescription = document.getElementById(
    "task-description"
  ) as HTMLTextAreaElement | null;

  const charCount = document.getElementById(
    "char-count"
  ) as HTMLParagraphElement | null;

  const tasksTodo = document.getElementById(
    "tasks-todo"
  ) as HTMLDivElement | null;

  const tasksInProgress = document.getElementById(
    "tasks-in-progress"
  ) as HTMLDivElement | null;

  const tasksCompleted = document.getElementById(
    "tasks-completed"
  ) as HTMLDivElement | null;



  if (
    !addTaskBtn ||
    !modalOverlay ||
    !closeModalBtn ||
    !cancelBtn ||
    !taskForm ||
    !taskDescription ||
    !charCount ||
    !tasksTodo ||
    !tasksInProgress ||
    !tasksCompleted
  ) {

    return;
  }

  interface Task {
    id: string;
    title: string;
    description: string;
    priority: string;
    dueDate: string;
    status: "todo" | "in-progress" | "completed";
    createdAt: string;
  }




  const STORAGE_KEY = "tasks";

  let tasks: Task[] = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );


  let editingTaskId: string | null = null;


  function saveTasks(): void {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(tasks)
    );

  }


  function openModal(): void {

    modalOverlay.classList.remove("hidden");

    modalOverlay.classList.add("flex");

    document.body.classList.add("overflow-hidden");

  }


  function closeModal(): void {

    modalOverlay.classList.add("hidden");

    modalOverlay.classList.remove("flex");

    document.body.classList.remove("overflow-hidden");

    taskForm.reset();

    charCount.textContent = "0/500";

    editingTaskId = null;


    const submitText = document.getElementById(
      "submit-btn-text"
    );

    if (submitText) {

      submitText.textContent = "Add Task";

    }

  }


  addTaskBtn.addEventListener("click", () => {

    editingTaskId = null;


    const submitText = document.getElementById(
      "submit-btn-text"
    );

    if (submitText) {

      submitText.textContent = "Add Task";

    }


    openModal();

  });


  closeModalBtn.addEventListener(
    "click",
    closeModal
  );



  cancelBtn.addEventListener(
    "click",
    closeModal
  );


  modalOverlay.addEventListener(
    "click",
    (event: MouseEvent) => {

      if (event.target === modalOverlay) {

        closeModal();

      }

    }
  );


  // ==========================================
  // ESCAPE
  // ==========================================

  document.addEventListener(
    "keydown",
    (event: KeyboardEvent) => {

      if (event.key === "Escape") {

        closeModal();

      }

    }
  );


  taskDescription.addEventListener(
    "input",
    () => {

      charCount.textContent =
        `${taskDescription.value.length}/500`;

    }
  );




  function createTaskCard(
    task: Task
  ): HTMLDivElement {

    const card =
      document.createElement("div");


    card.className =
      "group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200";


    card.dataset.taskId =
      task.id;



    let priorityClass = "";

    let dotClass = "";


    if (task.priority === "low") {

      priorityClass =
        "bg-green-50 text-green-600";

      dotClass =
        "bg-green-500";

    }

    else if (task.priority === "medium") {

      priorityClass =
        "bg-amber-50 text-amber-600";

      dotClass =
        "bg-amber-500";

    }

    else {

      priorityClass =
        "bg-red-50 text-red-600";

      dotClass =
        "bg-red-500";

    }


    const priorityText =
      task.priority.charAt(0).toUpperCase() +
      task.priority.slice(1);



    let dueDateHTML = "";


    if (task.dueDate) {

      dueDateHTML = `
        <div class="flex items-center gap-1.5">

          <i class="fa-regular fa-calendar"></i>

          <span>${task.dueDate}</span>

        </div>
      `;

    }


    const descriptionHTML =
      task.description
        ? `
          <p
            class="text-slate-500 text-sm mb-4
            leading-relaxed line-clamp-2"
          >
            ${task.description}
          </p>
        `
        : "";

    let statusButtons = "";


    if (task.status === "todo") {

      statusButtons = `

        <button
          class="status-btn
          text-[11px] px-3 py-2 rounded-lg
          font-semibold transition-all duration-200
          flex items-center gap-1.5
          hover:scale-105 active:scale-95
          bg-amber-100 text-amber-700
          hover:bg-amber-200"

          data-task-id="${task.id}"

          data-status="in-progress"
        >

          <i
            class="fa-solid fa-play pointer-events-none"
          ></i>

          <span>Start</span>

        </button>


        <button
          class="status-btn
          text-[11px] px-3 py-2 rounded-lg
          font-semibold transition-all duration-200
          flex items-center gap-1.5
          hover:scale-105 active:scale-95
          bg-emerald-100 text-emerald-700
          hover:bg-emerald-200"

          data-task-id="${task.id}"

          data-status="completed"
        >

          <i
            class="fa-solid fa-check pointer-events-none"
          ></i>

          <span>Complete</span>

        </button>

      `;

    }


    if (task.status === "in-progress") {

      statusButtons = `

        <button
          class="status-btn
          text-[11px] px-3 py-2 rounded-lg
          font-semibold transition-all duration-200
          flex items-center gap-1.5
          hover:scale-105 active:scale-95
          bg-emerald-100 text-emerald-700
          hover:bg-emerald-200"

          data-task-id="${task.id}"

          data-status="completed"
        >

          <i
            class="fa-solid fa-check pointer-events-none"
          ></i>

          <span>Complete</span>

        </button>

      `;

    }

    if (task.status === "completed") {

      statusButtons = `

        <span
          class="text-[11px] px-3 py-2
          rounded-lg font-semibold
          flex items-center gap-1.5
          bg-emerald-100 text-emerald-700"
        >

          <i class="fa-solid fa-circle-check"></i>

          Completed

        </span>

      `;

    }


    const taskIndex =
      tasks.findIndex(
        item => item.id === task.id
      ) + 1;


    card.innerHTML = `

      <!-- TOP BAR -->

      <div
        class="flex items-center
        justify-between mb-3"
      >

        <div
          class="flex items-center gap-2"
        >

          <span
            class="w-2 h-2 rounded-full
            ${dotClass}"
          ></span>


          <span
            class="text-[10px]
            font-medium text-slate-400
            uppercase tracking-wider"
          >

            #${String(taskIndex).padStart(3, "0")}

          </span>

        </div>


        <!-- EDIT / DELETE -->

        <div
          class="flex items-center gap-1
          opacity-0 group-hover:opacity-100
          transition-opacity"
        >

          <button
            class="edit-btn
            text-slate-400
            hover:text-indigo-500
            hover:bg-indigo-50
            w-7 h-7 rounded-lg
            flex items-center
            justify-center
            transition-colors"

            data-task-id="${task.id}"

            title="Edit task"
          >

            <i
              class="fa-solid fa-pen
              text-xs pointer-events-none"
            ></i>

          </button>


          <button
            class="delete-btn
            text-slate-400
            hover:text-red-500
            hover:bg-red-50
            w-7 h-7 rounded-lg
            flex items-center
            justify-center
            transition-colors"

            data-task-id="${task.id}"

            title="Delete task"
          >

            <i
              class="fa-solid fa-trash-can
              text-xs pointer-events-none"
            ></i>

          </button>

        </div>

      </div>


      <!-- TITLE -->

      <h3
        class="font-semibold
        text-slate-800
        mb-2 leading-snug"
      >

        ${task.title}

      </h3>


      <!-- DESCRIPTION -->

      ${descriptionHTML}


      <!-- TAGS -->

      <div
        class="flex flex-wrap
        items-center gap-2 mb-4"
      >

        <span
          class="${priorityClass}
          text-[10px]
          font-semibold
          px-2 py-1
          rounded-full
          flex items-center
          gap-1.5
          uppercase
          tracking-wide"
        >

          <span
            class="w-1.5 h-1.5
            rounded-full
            ${dotClass}"
          ></span>

          ${priorityText}

        </span>

      </div>


      <!-- META -->

      <div
        class="flex items-center gap-3
        text-xs text-slate-400
        pb-3 mb-3
        border-b border-slate-100"
      >

        <div
          class="flex items-center gap-1.5"
        >

          <i
            class="fa-regular fa-clock"
          ></i>

          <span>
            ${task.createdAt}
          </span>

        </div>


        ${dueDateHTML}

      </div>


      <!-- STATUS BUTTONS -->

      <div
        class="flex flex-wrap gap-2"
      >

        ${statusButtons}

      </div>

    `;


    return card;

  }

  function renderTasks(): void {

    tasksTodo.innerHTML = "";

    tasksInProgress.innerHTML = "";

    tasksCompleted.innerHTML = "";


    tasks.forEach((task) => {

      const card =
        createTaskCard(task);


      if (task.status === "todo") {

        tasksTodo.appendChild(card);

      }


      else if (
        task.status === "in-progress"
      ) {

        tasksInProgress.appendChild(card);

      }


      else if (
        task.status === "completed"
      ) {

        tasksCompleted.appendChild(card);

      }

    });


    updateColumnCounts();

  }


  function updateColumnCounts(): void {

    const todoCount =
      tasks.filter(
        task => task.status === "todo"
      ).length;


    const progressCount =
      tasks.filter(
        task => task.status === "in-progress"
      ).length;


    const completedCount =
      tasks.filter(
        task => task.status === "completed"
      ).length;


    const columns =
      document.querySelectorAll(
        "#columns-container > [data-status]"
      );


    columns.forEach((column) => {

      const status =
        column.getAttribute(
          "data-status"
        );


      const countElement =
        column.querySelector(
          "p.text-xs"
        );


      if (!countElement) return;


      if (status === "todo") {

        countElement.textContent =
          `${todoCount} task${todoCount !== 1 ? "s" : ""}`;

      }


      else if (
        status === "in-progress"
      ) {

        countElement.textContent =
          `${progressCount} task${progressCount !== 1 ? "s" : ""}`;

      }


      else if (
        status === "completed"
      ) {

        countElement.textContent =
          `${completedCount} task${completedCount !== 1 ? "s" : ""}`;

      }

    });

  }


  taskForm.addEventListener(
    "submit",
    (event: SubmitEvent) => {

      event.preventDefault();


      const titleInput =
        document.getElementById(
          "task-title"
        ) as HTMLInputElement | null;


      const priorityInput =
        document.getElementById(
          "task-priority"
        ) as HTMLSelectElement | null;


      const dateInput =
        document.getElementById(
          "task-due-date"
        ) as HTMLInputElement | null;


      if (
        !titleInput ||
        !priorityInput ||
        !dateInput
      ) {

        console.error(
          "❌ Form inputs are missing!"
        );

        return;

      }


      const title =
        titleInput.value.trim();


      const description =
        taskDescription.value.trim();


      const priority =
        priorityInput.value;


      const dueDate =
        dateInput.value;


      if (title.length < 3) {

        alert(
          "Title must be at least 3 characters"
        );

        return;

      }


      if (editingTaskId) {

        const task =
          tasks.find(
            task =>
              task.id === editingTaskId
          );


        if (task) {

          task.title =
            title;

          task.description =
            description;

          task.priority =
            priority;

          task.dueDate =
            dueDate;

        }

      }


      else {

        const newTask: Task = {

          id:
            `task-${Date.now()}-${Math.random()
              .toString(36)
              .substring(2, 8)}`,

          title,

          description,

          priority,

          dueDate,

          status: "todo",

          createdAt:
            new Date().toLocaleString()

        };


        tasks.push(newTask);

      }

      saveTasks();
      renderTasks();
      closeModal();

    }
  );


  document.addEventListener(
    "click",
    (event) => {

      const target =
        event.target as HTMLElement;

      const deleteBtn =
        target.closest(
          ".delete-btn"
        ) as HTMLButtonElement | null;


      if (deleteBtn) {

        const taskId =
          deleteBtn.dataset.taskId;


        if (!taskId) return;


        const confirmed =
          confirm(
            "Are you sure you want to delete this task?"
          );


        if (!confirmed) return;


        tasks =
          tasks.filter(
            task =>
              task.id !== taskId
          );


        saveTasks();


        renderTasks();

        return;

      }

      const editBtn =
        target.closest(
          ".edit-btn"
        ) as HTMLButtonElement | null;


      if (editBtn) {

        const taskId =
          editBtn.dataset.taskId;


        if (!taskId) return;


        const task =
          tasks.find(
            task =>
              task.id === taskId
          );


        if (!task) return;


        editingTaskId =
          task.id;


        const titleInput =
          document.getElementById(
            "task-title"
          ) as HTMLInputElement;


        const priorityInput =
          document.getElementById(
            "task-priority"
          ) as HTMLSelectElement;


        const dateInput =
          document.getElementById(
            "task-due-date"
          ) as HTMLInputElement;


        titleInput.value =
          task.title;


        priorityInput.value =
          task.priority;


        dateInput.value =
          task.dueDate;


        taskDescription.value =
          task.description;


        charCount.textContent =
          `${task.description.length}/500`;


        const submitText =
          document.getElementById(
            "submit-btn-text"
          );


        if (submitText) {

          submitText.textContent =
            "Update Task";

        }


        openModal();

        return;

      }

      const statusBtn =
        target.closest(
          ".status-btn"
        ) as HTMLButtonElement | null;


      if (statusBtn) {

        const taskId =
          statusBtn.dataset.taskId;


        const newStatus =
          statusBtn.dataset.status as
            | "todo"
            | "in-progress"
            | "completed";


        if (
          !taskId ||
          !newStatus
        ) {

          return;

        }


        const task =
          tasks.find(
            task =>
              task.id === taskId
          );


        if (!task) return;


        task.status =
          newStatus;

        saveTasks();


        renderTasks();

      }

    }
  );

  renderTasks();

});