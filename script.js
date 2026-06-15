const noteinput = document.getElementById('noteinput');
const btn = document.getElementById('btn');
const notelist = document.getElementById('notelist');

let notes = JSON.parse(localStorage.getItem('notes')) ||  [];

function addnote (){
if (noteinput.value.trim() === '') return; // Prevent adding empty notes

notes.push(noteinput.value.trim());
localStorage.setItem('notes', JSON.stringify(notes));
noteinput.value = '';

displaynotes();

}

// DISPLAY FUNCTION 

function displaynotes() {

    notelist.innerHTML = '';
    
   notes.forEach((note,index) => {
    // div 
    const div = document.createElement('div');
    div.classList.add('note');
    div.textContent = note;
    // deletebtn
    const deletebtn = document.createElement('button');
    deletebtn.textContent = 'Delete'
    // fuction for deletebtn
    deletebtn.addEventListener('click',() => {
    notes.splice(index,1);
    localStorage.setItem('notes', JSON.stringify(notes));
    displaynotes();
    });

    // edit btn 
    const edit = document.createElement('button');
    edit.textContent = 'EDIT';
    // edit function 
    edit.addEventListener('click', () => {
        const newnote = prompt('EDIT YOUR NOTE:',notes[index]);
        if (newnote !== null && newnote.trim() !== ''){
            notes[index] = newnote.trim();
            localStorage.setItem('notes',JSON.stringify(notes));
            displaynotes();
        }
    });
    div.appendChild(deletebtn);
    notelist.appendChild(div);
    div.appendChild(edit);
   });


}
// button event listener
btn.addEventListener('click', (e) =>{
    e.preventDefault();
    addnote();
});
noteinput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = this.scrollHeight + 'px';
});

displaynotes();