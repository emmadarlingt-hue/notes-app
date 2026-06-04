let notes = JSON.parse(localStorage.getItem('notes')) || [];
let currentId = null;

function saveToStorage() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function renderList() {
  const list = document.getElementById('notesList');
  list.innerHTML = '';
  notes.forEach(note => {
    const item = document.createElement('div');
    item.className = 'note-item' + (note.id === currentId ? ' active' : '');
    item.innerHTML = `
      <div class="note-item-title">${note.title || 'Untitled'}</div>
      <div class="note-item-preview">${note.body || 'No content'}</div>
    `;
    item.onclick = () => loadNote(note.id);
    list.appendChild(item);
  });
}

function loadNote(id) {
  currentId = id;
  const note = notes.find(n => n.id === id);
  document.getElementById('noteTitle').value = note.title;
  document.getElementById('noteBody').value = note.body;
  updateWordCount();
  renderList();
}

function newNote() {
  const note = {
    id: Date.now(),
    title: '',
    body: '',
    created: new Date().toISOString()
  };
  notes.unshift(note);
  saveToStorage();
  loadNote(note.id);
}

function saveNote() {
  if (!currentId) return;
  const note = notes.find(n => n.id === currentId);
  note.title = document.getElementById('noteTitle').value;
  note.body = document.getElementById('noteBody').value;
  saveToStorage();
  renderList();

  // Show "Saved ✓" briefly
  const msg = document.getElementById('savedMsg');
  msg.classList.add('show');
  setTimeout(() => msg.classList.remove('show'), 1500);
}

function deleteNote() {
  if (!currentId) return;
  notes = notes.filter(n => n.id !== currentId);
  currentId = null;
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteBody').value = '';
  saveToStorage();
  renderList();
}

function updateWordCount() {
  const text = document.getElementById('noteBody').value;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  document.getElementById('wordCount').textContent = `${words} word${words !== 1 ? 's' : ''}`;
}

document.getElementById('noteBody').addEventListener('input', updateWordCount);

// Auto-save as you type
document.getElementById('noteTitle').addEventListener('input', saveNote);
document.getElementById('noteBody').addEventListener('input', saveNote);

// Load first note on startup
renderList();
if (notes.length > 0) loadNote(notes[0].id);