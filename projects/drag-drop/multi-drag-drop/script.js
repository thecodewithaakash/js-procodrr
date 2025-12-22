// Track the dragged element
let draggedItem = null;

// Setup draggable items
document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('dragstart', e => {
    draggedItem = item;
    e.dataTransfer.setData('text/plain', item.id);
    setTimeout(() => item.style.display = 'none', 0);
  });

  item.addEventListener('dragend', () => {
    draggedItem.style.display = 'block';
    draggedItem = null;
  });
});

// Setup drop zones
document.querySelectorAll('.zone').forEach(zone => {
  zone.addEventListener('dragover', e => {
    e.preventDefault(); // Allow drop
  });

  zone.addEventListener('drop', e => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    const item = document.getElementById(id);
    zone.appendChild(item);
  });
});


























