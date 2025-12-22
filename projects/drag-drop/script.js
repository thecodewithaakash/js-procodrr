const dragItem = document.getElementById("dragItem");
const dropZone = document.getElementById("dropZone");

// When dragging starts
dragItem.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text/plain", e.target.id);
  e.target.style.opacity = "0.5";
});

// When dragging ends
dragItem.addEventListener("dragend", (e) => {
  e.target.style.opacity = "1";
});

// Allow drop
dropZone.addEventListener("dragover", (e) => {
  e.preventDefault(); // Important to allow dropping
  dropZone.style.backgroundColor = "#e0f7fa";
});

// When dropped
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain");
  const element = document.getElementById(id);
  dropZone.appendChild(element);
  dropZone.style.backgroundColor = "";
});
