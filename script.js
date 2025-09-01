const greetings = document.getElementById("greetings");
const container = document.querySelectorAll(".box");
const nameInput = document.getElementById("nameInput");
const greetbtn = document.getElementById("greetBtn");

greetbtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name) {
    greetings.textContent = `Hello, ${name}`;
  } else {
    greetings.textContent = `Hello`;
  }
});
container.forEach((box) => {
  box.addEventListener("click", () => {
    const color = box.getAttribute("data-color");
    box.style.backgroundColor = color;
    box.style.color = "white";
  });
});
