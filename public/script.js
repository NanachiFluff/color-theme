const socket = io();

const buttons = document.querySelectorAll("button");
const note = document.getElementById("note");


function randomColor() {
  const rgb = ['a','b','c','d','e','f','0','1','2','3','4','5','6','7','8','9'];
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += rgb[Math.floor(Math.random() * 16)];
  }
  return color;
}


buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    let color;
    if (btn.classList.contains("light")) {
      color = "#ffffff";
      note.style.display = "none";
    } else if (btn.classList.contains("dark")) {
      color = "#000000";
      note.style.display = "none";
    } else {
      color = randomColor();
      note.style.display = "block";
    }


    socket.emit("changeColor", color);
  });
});


socket.on("updateColor", (color) => {
  document.body.style.backgroundColor = color;


  if (color !== "#ffffff" && color !== "#000000") {
    note.style.display = "block";
  } else {
    note.style.display = "none";
  }
});
