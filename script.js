const input = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-task-btn");
const errorMsg = document.querySelector("#error-message");
const taskList = document.querySelector("#task-list");

    addBtn.addEventListener("click", () => {
      const teks = input.value.trim();
      if (teks === "") {
        errorMsg.textContent = "Task cannot be empty!";
        return;
      }
      errorMsg.textContent = "";

      const taskItem = document.createElement("li");

      const theTaskLabel = document.createElement("label");
      theTaskLabel.textContent = teks;

      const actions = document.createElement("div");
      actions.className = "task-actions";

    const finishBtn = document.createElement("button");
    finishBtn.type = "button";
    finishBtn.className = "finish-btn";
    finishBtn.textContent = "COMPLETE";
    finishBtn.addEventListener("click", () => {
      taskItem.classList.toggle("complete-item");
      finishBtn.textContent = taskItem.classList.contains("complete-item")
      ? "CANCEL" 
      : "COMPLETE";
    });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "DELETE";
  deleteBtn.addEventListener("click", () => {
    taskItem.remove();
  });

  actions.appendChild(finishBtn);
  actions.appendChild(deleteBtn);
  taskItem.appendChild(theTaskLabel);
  taskItem.appendChild(actions);
  taskList.appendChild(taskItem);

  input.value = "";
  });