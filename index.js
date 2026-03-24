// Get DOM elements
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const saveBtn = document.getElementById('saveNote');
const loadBtn = document.getElementById('loadNote');
const themeBtn = document.getElementById('toggleTheme');
const statusText = document.getElementById('statusText');


// --- Core Functions ---
/** Save note to localStorage */
function saveNote() {
    const note = {
        title: noteTitle.value.trim(),
        content: noteContent.value.trim(),
        timestamp: new Date().toLocaleString()
    };

    if (!note.title && !note.content) {
        updateStatus("Error: Empty note can't be saved", "#f44336");
        return;
    }

    localStorage.setItem('savedNote', JSON.stringify(note));
    updateStatus(`Saved at ${note.timestamp}`, "#4caf50");
}

/** Load last saved note from localStorage */
function loadNote() {
    const savedNote = localStorage.getItem('savedNote');
    if (!savedNote) {
        updateStatus("No saved note found", "#ff9800");
        return;
    }

    const note = JSON.parse(savedNote);
    noteTitle.value = note.title;
    noteContent.value = note.content;
    updateStatus(`Loaded (saved ${note.timestamp})`, "#2196f3");
}

/** Toggle dark/light theme */
function toggleTheme() {
    document.body.classList.toggle('dark');
    const isDarkMode = document.body.classList.contains('dark');
    
    // Update button text and save preference
    themeBtn.textContent = isDarkMode ? "Light Mode" : "Dark Mode";
    localStorage.setItem('notepadTheme', isDarkMode ? 'dark' : 'light');
}

/** Initialize theme based on saved preference */
function initTheme() {
    const savedTheme = localStorage.getItem('notepadTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        themeBtn.textContent = "Light Mode";
    }
}

/** Update status bar text and color */
function updateStatus(message, color) {
    statusText.textContent = message;
    statusText.style.color = color;
}


// --- Event Listeners ---
saveBtn.addEventListener('click', saveNote);
loadBtn.addEventListener('click', loadNote);
themeBtn.addEventListener('click', toggleTheme);

// Show "unsaved changes" indicator on input
[noteTitle, noteContent].forEach(element => {
    element.addEventListener('input', () => {
        updateStatus("Unsaved changes", "#ff9800");
    });
});


// --- Initialize on page load ---
window.addEventListener('load', initTheme);