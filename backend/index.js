const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 7070;

let notes = [];
let nextId = 1;

app.use(cors());
app.use(express.json());

// GET /notes — список заметок
app.get('/notes', (req, res) => {
  res.json(notes);
});

// POST /notes — добавление заметки
app.post('/notes', (req, res) => {
  const { content } = req.body;
  if (typeof content !== 'string' || !content.trim()) {
    res.status(400).json({ error: 'content is required' });
    return;
  }
  const note = { id: nextId++, content: content.trim() };
  notes.push(note);
  res.status(204).end();
});

// DELETE /notes/:id — удаление заметки
app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter((n) => n.id !== id);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Notes API listening on http://localhost:${PORT}`);
});
