import { useState, useEffect, useCallback } from 'react';
import './index.css';

const URL = 'http://localhost:7070/notes';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch(URL);
      if (!res.ok) throw new Error(`Ошибка загрузки: ${res.status}`);
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      alert(err.message);
    }
  }, []);

  // Первоначальная загрузка: GET http://localhost:7070/notes
  useEffect(() => {
    load();
  }, [load]);

  // Добавление: POST с телом { id: 0, content: "..." }
  const add = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      const res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 0, content: content.trim() }),
      });
      if (!res.ok) throw new Error(`Ошибка добавления: ${res.status}`);
      setContent('');
      await load(); // после POST — перезапрашиваем список
    } catch (err) {
      alert(err.message);
    }
  };

  // Удаление: DELETE /notes/{id}
  const remove = async (id) => {
    try {
      const res = await fetch(`${URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`Ошибка удаления: ${res.status}`);
      await load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="app">
      <header className="toolbar">
        <h1>Заметки</h1>
        {/* Кнопка «Обновить» — две зелёные стрелочки */}
        <button className="refresh" title="Обновить" onClick={load}>⟳</button>
      </header>

      <div className="notes">
        {notes.map((note) => (
          <div className="note" key={note.id}>
            <button
              className="note-close"
              title="Удалить"
              onClick={() => remove(note.id)}
            >
              ×
            </button>
            <p className="note-content">{note.content}</p>
          </div>
        ))}
      </div>

      <form className="form" onSubmit={add}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Текст заметки"
        />
        <button type="submit">Добавить</button>
      </form>
    </div>
  );
}
