function addItem() {
  let input = document.getElementById("myInput");
  let value = input.value;
  if (value === "") {
    alert("please type something first!");
    return;
  }
  let list = document.getElementById("myList");
  let newItem = document.createElement("li"); newItem.textContent = value;
  list.appendChild(newItem);
  input.value = "";
}