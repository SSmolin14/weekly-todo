// Calculate work week and date range
function getWeekInfo() {
  const today = new Date();
  const firstDayOfYear = new Date(today.getFullYear(), 0, 1);
  const pastDaysOfYear = (today - firstDayOfYear) / 86400000;
  const weekNumber = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);

  // Calculate Monday and Sunday of this week
  const dayOfWeek = today.getDay(); // 0 = Sunday
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const formatDate = (d) => `${d.getMonth()+1}/${d.getDate()}`;
  return `Work Week ${weekNumber} (${formatDate(monday)} - ${formatDate(sunday)})`;
}

// Display week info
document.getElementById('week-header').textContent = getWeekInfo();

// To-do list functionality
const tasksUL = document.getElementById('tasks');
const addBtn = document.getElementById('add-btn');
const newTaskInput = document.getElementById('new-task');

// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(addTaskToDOM);

// Add task when button is clicked
addBtn.addEventListener('click', () => {
  const taskText = newTaskInput.value.trim();
  if (taskText) {
    tasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    addTaskToDOM(taskText);
    newTaskInput.value = '';
  }
});

// Add task element to DOM
function addTaskToDOM(task) {
  const li = document.createElement('li');
  li.textContent = task;

  // Remove task on click
  li.addEventListener('click', () => {
    li.remove();
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  });

  tasksUL.appendChild(li);
}
