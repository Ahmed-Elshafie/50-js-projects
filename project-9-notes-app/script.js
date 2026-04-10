// NOTES-APP

const notesContainer = document.querySelector('.notes-container');
const createBtn = document.querySelector('.btn');
const notes = document.querySelectorAll('.input-box');

function updateStroage() {
  localStorage.setItem('notes', notesContainer.innerHTML);
}
function showNotes() {
  notesContainer.innerHTML = localStorage.getItem('notes') || '';
}
showNotes();

createBtn.addEventListener('click', () => {
  let inputBox = document.createElement('p');
  let img = document.createElement('img');
  inputBox.className = 'input-box';
  inputBox.setAttribute('contenteditable', 'true');
  img.src = 'images/delete.png';
  notesContainer.appendChild(inputBox).appendChild(img);

  inputBox.addEventListener('input', () => {
    updateStroage();
  });

  updateStroage();
});

notesContainer.addEventListener('click', (e) => {
  if (e.target.tagName === 'IMG') {
    e.target.parentElement.remove();
    updateStroage();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.execCommand('insertLineBreak');
    e.preventDefault();
  }
});
