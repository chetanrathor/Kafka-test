const express = require('express');
const router = express.Router();
const produceMessage = require('../../kafka/producer');

let todos = []; // in-memory storage

router.post('/', async (req, res) => {
  const { title } = req.body;
  const todo = { id: Date.now(), title };
  todos.push(todo);
  await produceMessage('todo-created', todo);
  res.status(201).json(todo);
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  const index = todos.findIndex(todo => todo.id == id);
  if (index === -1) return res.status(404).send('Not found');
  todos[index].title = title;
  await produceMessage('todo-updated', todos[index]);
  res.json(todos[index]);
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(todo => todo.id == id);
  if (index === -1) return res.status(404).send('Not found');
  const removed = todos.splice(index, 1)[0];
  await produceMessage('todo-deleted', removed);
  res.json(removed);
});

router.get('/', (req, res) => {
  res.json(todos);
});

module.exports = router;
