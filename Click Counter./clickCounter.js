let count = 0

function countClick() {
  count = count + 1
  let text = document.getElementById("counter").innerHTML ="you have clicked" + count + "times";
  if (count % 2 === 0) {
    document.getElementById("counter").style.color = "green"
  }
  else {
    document.getElementById("counter").style.color = "red"
  }
}
