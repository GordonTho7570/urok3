const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");
const countEl = document.getElementById("count");

let count = 0;

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    list.removeChild(li);
    count--;
    countEl.textContent = count;
  });

  li.appendChild(doneBtn);
  li.appendChild(delBtn);
  list.appendChild(li);

  count++;
  countEl.textContent = count;

  input.value = "";
});