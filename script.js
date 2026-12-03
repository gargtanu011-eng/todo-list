function addTask() {
  let input = document.getElementaryById("task");
  let task = input.value trim();

  if (task === "") {
    alert("please enter a task!");
    return;
  }

  let li = documentElement("li");
  li.innerText = task;

  document.getElementaryById("list").appendChild(li);
  input.value = "";
}
