const myLibrary = [];
const addBookButton = document.getElementById('add-book-button');
const addBookDialog = document.getElementById('add-book-dialog');
const library = document.querySelector('.content')
const addBookForm = document.getElementById('add-book-form')
const submitButton = document.getElementById('submit-button')
const closeButton = document.getElementById('close-button')


class Book {
  constructor(id, author, title, page, read) {
    this.id = id;
    this.author = author;
    this.title = title;
    this.page = page;
    this.read = read;
  }
}

function addBookToLibrary() {
  let id = crypto.randomUUID()
  let author = document.getElementById('author').value
  let title = document.getElementById('title').value
  let page = document.getElementById('page').value
  let read = document.getElementById('read').checked
  let book = new Book(id, author, title, page, read)
  myLibrary.push(book)
}



function createLibraryCard(Book){
    const card = document.createElement('div')
    const title = document.createElement('h2')
    const author = document.createElement('p')
    const page = document.createElement('p')
    const read = document.createElement('label')
    const remove = document.createElement('button')
    const switchLabel = document.createElement('label')
    const checkbox = document.createElement('input')
    const slider = document.createElement('span')
    const readBar = document.createElement('div')


    title.textContent = Book.title
    author.textContent = "by " + Book.author
    page.textContent = Book.page + " pages"
    checkbox.checked = Book.read
    read.textContent = "Read"

    remove.innerHTML = '&times;';
    checkbox.type = 'checkbox'
    checkbox.id = Book.id

    card.classList.add('library-card')
    title.classList.add('library-title')
    author.classList.add('library-author')
    page.classList.add('library-page')
    readBar.classList.add('read-bar')
    read.classList.add('library-read')
    read.setAttribute('for', Book.id)
    remove.classList.add('remove-button')
    switchLabel.classList.add('switch')
    slider.classList.add('slider')

    readBar.appendChild(read)
    readBar.appendChild(switchLabel)
    switchLabel.appendChild(checkbox);
    switchLabel.appendChild(slider);

    card.setAttribute('bookID', Book.id)
    card.appendChild(title)
    card.appendChild(author)
    card.appendChild(page)
    card.appendChild(readBar)  
    card.appendChild(remove)

    library.appendChild(card)

    checkbox.addEventListener('change', () => {
        Book.read = checkbox.checked;
    });

    remove.addEventListener('click', removeBookCard)
}

function removeBookCard(e){
    const bookID = e.target.parentElement.getAttribute('bookID')
    const index = myLibrary.findIndex(book => book.id === bookID);
    myLibrary.splice(index, 1);
    e.target.parentElement.remove()
}

addBookButton.addEventListener('click', ()=>{
    addBookDialog.showModal()
});

addBookDialog.addEventListener('click', (e)=>{
    const dialogDimensions = addBookDialog.getBoundingClientRect();
    if (
        e.clientX < dialogDimensions.left ||
        e.clientX > dialogDimensions.right ||
        e.clientY < dialogDimensions.top ||
        e.clientY > dialogDimensions.bottom
    ) {
        addBookForm.reset()
        addBookDialog.close();
    }

})

addBookForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    addBookToLibrary()
    createLibraryCard(myLibrary.at(-1))
    addBookForm.reset()
    addBookDialog.close()
})

closeButton.addEventListener('click', ()=>{
    addBookForm.reset()
    addBookDialog.close()
})