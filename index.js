
const API_KEY = 8; 
const API_URL = `https://fewd-todolist-api.onrender.com/tasks?api_key=${API_KEY}`;

// Render tasks in the DOM
function renderTasks(tasks) {
  const $list = $('#todo-list');
  $list.empty();
  tasks.forEach(task => {
    const isComplete = task.completed;
    const $item = $(`
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <span class="${isComplete ? 'text-decoration-line-through text-muted' : ''}">${task.content}</span>
        <div>
          <button class="btn btn-sm btn-success me-2 toggle-complete" data-id="${task.id}">${isComplete ? 'Mark Active' : 'Mark Complete'}</button>
          <button class="btn btn-sm btn-danger delete-task" data-id="${task.id}">Remove</button>
        </div>
      </li>
    `);
    $list.append($item);
  });
}

// Fetch tasks from API
function fetchTasks() {
  $.ajax({
    type: 'get',
    url: API_URL,
    dataType: 'json',
    success: function(response) {
      renderTasks(response.tasks);
    },
    error: function(request, status, error) {
      console.error(error);
    }
  });
}

// Add new task
$('#todo-form').on('submit', function(e) {
  e.preventDefault();
  const content = $('#todo-input').val().trim();
  if (!content) return;
  $.ajax({
    type: 'post',
    url: `https://fewd-todolist-api.onrender.com/tasks?api_key=${API_KEY}`,
    contentType: 'application/json',
    data: JSON.stringify({ task: { content } }),
    dataType: 'json',
    success: function() {
      $('#todo-input').val('');
      fetchTasks();
    },
    error: function(request, status, error) {
      console.error(error);
    }
  });
});

// Remove task
$('#todo-list').on('click', '.delete-task', function() {
  const id = $(this).data('id');
  $.ajax({
    type: 'delete',
    url: `https://fewd-todolist-api.onrender.com/tasks/${id}?api_key=${API_KEY}`,
    dataType: 'json',
    success: function() {
      fetchTasks();
    },
    error: function(request, status, error) {
      console.error(error);
    }
  });
});

// Toggle complete/active
$('#todo-list').on('click', '.toggle-complete', function() {
  const id = $(this).data('id');
  const isComplete = $(this).text().includes('Active');
  $.ajax({
    type: 'put',
    url: `https://fewd-todolist-api.onrender.com/tasks/${id}/mark_${isComplete ? 'active' : 'complete'}?api_key=${API_KEY}`,
    dataType: 'json',
    success: function() {
      fetchTasks();
    },
    error: function(request, status, error) {
      console.error(error);
    }
  });
});

// Initial fetch
$(document).ready(fetchTasks);
