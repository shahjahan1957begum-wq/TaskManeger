let todo = [];
 let listBox = document.querySelector(".list-container");
function adding() {
  let taskField = document.querySelector(".user-task-input");
  let task = taskField.value;
  if (task == "" || task==" ") {
    alert("Please enter your task");
    return;
  }
  todo.push(task);
  taskField.value = "";
  showlist();
}
function showlist() {
  let finalhtml = "";
  for (let i = 0; i < todo.length; i++) {
    finalhtml =
      finalhtml +
      ` <p styly="font-size:50px ">
        ${todo[i]}
        <button onclick="update(${i})" >Edit</button>
        <button onclick="deleted(${i})" style="background-color:red;">Delete</button>
        
        </p>`;
  }

  listBox.innerHTML = finalhtml;
}
function deleted(index) {
  todo.splice(index, 1);
  showlist();
}
function update(index) {
  let updated = prompt("Update your task::", todo[index]);
  if (updated !== null && updated !== "") {
    todo[index] = updated;
    showlist();
  }
}
function clearAlltask(){
 listBox=""

}
