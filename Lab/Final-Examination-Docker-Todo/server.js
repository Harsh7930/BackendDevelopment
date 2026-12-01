const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = Number(process.env.PORT || 3000);
const dataDirectory = process.env.DATA_DIR || path.join(__dirname, 'docker-data');
const dataFile = path.join(dataDirectory, 'todos.json');

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

function ensureDataFile() {
  fs.mkdirSync(dataDirectory, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, '[]\n', 'utf8');
}

function readTodos() {
  ensureDataFile();
  try {
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeTodos(todos) {
  ensureDataFile();
  fs.writeFileSync(dataFile, `${JSON.stringify(todos, null, 2)}\n`, 'utf8');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function getTodo(id) {
  return readTodos().find((todo) => todo.id === id);
}

function page(title, content) {
  return `<!doctype html>
  <html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} | Docker Todo</title><link rel="stylesheet" href="/style.css"></head>
  <body><main><header><a href="/">Docker Todo</a><span>Persistent JSON volume demo</span></header>${content}</main></body></html>`;
}

app.get('/', (req, res) => {
  const todos = readTodos();
  const items = todos.length
    ? todos.map((todo) => `<li class="todo ${todo.completed ? 'completed' : ''}">
        <div><strong>${escapeHtml(todo.title)}</strong>${todo.description ? `<p>${escapeHtml(todo.description)}</p>` : ''}</div>
        <div class="actions">
          <form action="/todos/${todo.id}/toggle" method="post"><button type="submit">${todo.completed ? 'Undo' : 'Complete'}</button></form>
          <a class="button edit" href="/todos/${todo.id}/edit">Edit</a>
          <form action="/todos/${todo.id}/delete" method="post"><button class="delete" type="submit">Delete</button></form>
        </div>
      </li>`).join('')
    : '<p class="empty">No tasks yet. Create your first task below.</p>';
  res.send(page('Tasks', `<h1>My tasks</h1>
    <form class="task-form" action="/todos" method="post"><label>Task title<input name="title" maxlength="120" required placeholder="What needs to be done?"></label><label>Description (optional)<textarea name="description" maxlength="500" rows="3" placeholder="Add details"></textarea></label><button type="submit">Add task</button></form>
    <h2>${todos.length} task${todos.length === 1 ? '' : 's'}</h2><ul>${items}</ul>`));
});

app.post('/todos', (req, res) => {
  const title = (req.body.title || '').trim();
  const description = (req.body.description || '').trim();
  if (!title) return res.status(400).send(page('Invalid task', '<p class="error">Task title is required.</p><p><a href="/">Return to tasks</a></p>'));
  const todos = readTodos();
  todos.unshift({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, title, description, completed: false, createdAt: new Date().toISOString() });
  writeTodos(todos);
  res.redirect('/');
});

app.get('/todos/:id/edit', (req, res) => {
  const todo = getTodo(req.params.id);
  if (!todo) return res.status(404).send(page('Not found', '<p class="error">Task not found.</p>'));
  res.send(page('Edit task', `<h1>Edit task</h1><form class="task-form" action="/todos/${todo.id}/edit" method="post"><label>Task title<input name="title" maxlength="120" required value="${escapeHtml(todo.title)}"></label><label>Description<textarea name="description" maxlength="500" rows="3">${escapeHtml(todo.description || '')}</textarea></label><button type="submit">Save changes</button> <a href="/">Cancel</a></form>`));
});

app.post('/todos/:id/edit', (req, res) => {
  const title = (req.body.title || '').trim();
  const description = (req.body.description || '').trim();
  const todos = readTodos();
  const todo = todos.find((item) => item.id === req.params.id);
  if (!todo) return res.status(404).send(page('Not found', '<p class="error">Task not found.</p>'));
  if (!title) return res.status(400).send(page('Invalid task', '<p class="error">Task title is required.</p>'));
  todo.title = title; todo.description = description; todo.updatedAt = new Date().toISOString();
  writeTodos(todos); res.redirect('/');
});

app.post('/todos/:id/toggle', (req, res) => {
  const todos = readTodos(); const todo = todos.find((item) => item.id === req.params.id);
  if (todo) { todo.completed = !todo.completed; todo.updatedAt = new Date().toISOString(); writeTodos(todos); }
  res.redirect('/');
});

app.post('/todos/:id/delete', (req, res) => { writeTodos(readTodos().filter((todo) => todo.id !== req.params.id)); res.redirect('/'); });
app.get('/health', (req, res) => res.json({ status: 'ok', dataFile }));

ensureDataFile();
app.listen(port, '0.0.0.0', () => console.log(`Docker Todo running at http://0.0.0.0:${port}; data: ${dataFile}`));
