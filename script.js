function addTask() {
  const input = document.getElementById("task");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText; 

// complete button
const completeBtn = document.createElement("button");
  completeBtn.textContent = "Done";
  completeBtn.style.marginaLeft="10px";
    completeBtn.onclick= function ()
    {
li.style.textdecoration="line-through";
    };


  
//Delete button
const deleteBtn =
  document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.style.marginLeft="10px";
deleteBtn.style.background="red";
deleteBtn.onclick= function () { li.remove();
                               };
  
  li.appendChild(completeBtn);
 li.appendChild(deleteBtn);

document.getElementById("list").appendChild(li);
input.value = "";
}

  
