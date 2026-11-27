let count = 0

function showName() {
  count = count + 1;
  document.getElementById("moan").innerHTML="shey i been tell you?" + count + "i go soon rough!";
  
  if (count == 1) {
    document.getElementById("moan").style.color = "green";
  }
  else if (count == 2) {
    document.getElementById("moan").style.color = "blue";
  }
  else if (count == 3) {
    document.getElementById("moan").style.color = "red";
  }
  else {
   document.getElementById("moan").style.color = "purple";
  }
}