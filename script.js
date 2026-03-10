const addBtn = document.getElementById("addNote");
const container = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Save notes to localStorage
function saveNotes(){
localStorage.setItem("notes", JSON.stringify(notes));
}

// Display notes
function renderNotes(){

container.innerHTML = "";

notes.forEach((note,index)=>{

const noteDiv = document.createElement("div");
noteDiv.classList.add("note");

noteDiv.innerHTML = `
<span class="delete">X</span>
<textarea>${note}</textarea>
`;

const textarea = noteDiv.querySelector("textarea");
const deleteBtn = noteDiv.querySelector(".delete");

// Edit note
textarea.addEventListener("input",(e)=>{
notes[index] = e.target.value;
saveNotes();
});

// Delete note
deleteBtn.addEventListener("click",()=>{
notes.splice(index,1);
saveNotes();
renderNotes();
});

container.appendChild(noteDiv);

});

}

// Add new note
addBtn.addEventListener("click",()=>{
notes.push("");
saveNotes();
renderNotes();
});

// Load notes on page load
renderNotes();