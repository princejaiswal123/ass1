const { readTodos, writeTodos } = require('../models/todoModel')
     function getTodos(req, res) {
      const todos = readTodos()
    res.json(todos)
}
       function addTodo(req, res) {
      const { title, completed } = req.body
    if (!title) return res.status(400).json({ error: 'Title is required' })
       const todos = readTodos()
    const newTodo = {
        id: Date.now(),
        title,
        completed: completed || false,
    };
    todos.push(newTodo)
       writeTodos(todos)
        res.status(201).json(newTodo);
}
function searchTodos(req, res) {
    const query = req.query.q?.toLowerCase();
    if (!query) return res.status(400).json({ error: 'Query param `q` is required' });

    const todos = readTodos()
       const filtered = todos.filter(todo => todo.title.toLowerCase().includes(query));
    res.json(filtered);
}
function updateTodo(req, res) {
    const id = parseInt(req.params.id);
       const { title, completed } = req.body;
      const todos = readTodos();
    const index = todos.findIndex(todo => todo.id === id);

    if (index === -1) return res.status(404).json({ error: 'Todo not found' });

    if (title !== undefined) todos[index].title = title;
    if (completed !== undefined) todos[index].completed = completed;

    writeTodos(todos);
    res.json(todos[index]);
}
function deleteTodo(req, res) {
       const id = parseInt(req.params.id)
      const todos = readTodos()
    const filtered = todos.filter(todo => todo.id !== id);

    if (todos.length === filtered.length)
        return res.status(404).json({ error: 'Todo not found' });

    writeTodos(filtered);
      res.json({ message: 'Todo deleted' })
}
module.exports = {
 getTodos,
    addTodo,
    searchTodos,
    updateTodo,
 deleteTodo,
}